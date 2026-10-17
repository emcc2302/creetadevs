import nodemailer from 'nodemailer';

// Simple in-memory rate limiter for serverless instance (15 requests per 15 minutes)
const rateLimitMap = new Map();
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 15;

const checkRateLimit = (ip) => {
  const now = Date.now();
  const record = rateLimitMap.get(ip) || { count: 0, firstRequest: now };

  if (now - record.firstRequest > RATE_LIMIT_WINDOW_MS) {
    record.count = 1;
    record.firstRequest = now;
  } else {
    record.count += 1;
  }

  rateLimitMap.set(ip, record);
  return record.count <= MAX_REQUESTS_PER_WINDOW;
};

const sanitizeInput = (str) => {
  if (typeof str !== 'string') return '';
  return str.trim().replace(/[<>]/g, '');
};

const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

export default async function handler(req, res) {
  // Set CORS headers
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', process.env.FRONTEND_URL || '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,POST');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  if (req.method !== 'POST') {
    return res.status(405).json({ success: false, error: 'Method Not Allowed' });
  }

  const ip = req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'unknown';
  if (!checkRateLimit(ip)) {
    return res.status(429).json({
      success: false,
      error: 'Too many requests. Please wait a few minutes before trying again.',
    });
  }

  try {
    const { name, email, projectType, message, honeypot } = req.body || {};

    // Bot honeypot check
    if (honeypot && honeypot.length > 0) {
      return res.status(200).json({ success: true, message: 'Message received.' });
    }

    const cleanName = sanitizeInput(name);
    const cleanEmail = sanitizeInput(email);
    const cleanProjectType = sanitizeInput(projectType);
    const cleanMessage = sanitizeInput(message);

    const errors = [];
    if (!cleanName || cleanName.length < 2) errors.push('Name must be at least 2 characters.');
    if (cleanName.length > 100) errors.push('Name must be 100 characters or fewer.');
    if (!cleanEmail || !EMAIL_REGEX.test(cleanEmail)) {
      errors.push('Please provide a valid email address.');
    }
    if (!cleanProjectType) errors.push('Please select a project type.');
    if (!cleanMessage || cleanMessage.length < 10) errors.push('Message must be at least 10 characters.');
    if (cleanMessage.length > 3000) errors.push('Message is too long (maximum 3000 characters).');

    if (errors.length > 0) {
      return res.status(400).json({
        success: false,
        error: errors.join(' '),
      });
    }

    const contactEmail = process.env.CONTACT_EMAIL || 'hello@creetadevs.com';
    const smtpHost = process.env.SMTP_HOST;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASSWORD;
    const smtpPort = parseInt(process.env.SMTP_PORT || '587', 10);

    const inquiryDetails = {
      name: cleanName,
      email: cleanEmail,
      projectType: cleanProjectType,
      message: cleanMessage,
      receivedAt: new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }) + ' IST',
    };

    console.log('[Creetadevs Inquiry Received]', inquiryDetails);

    if (smtpHost && smtpUser && smtpPass) {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      // Email to admin
      await transporter.sendMail({
        from: `"Creetadevs Inquiries" <${smtpUser}>`,
        to: contactEmail,
        replyTo: cleanEmail,
        subject: `New Project Inquiry: ${cleanProjectType} - ${cleanName}`,
        html: `
          <div style="font-family: 'Manrope', Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 12px; background: #ffffff;">
            <div style="border-bottom: 2px solid #8C2B32; padding-bottom: 16px; margin-bottom: 20px;">
              <h2 style="color: #0F172A; margin: 0;">New Project Inquiry</h2>
              <p style="color: #64748b; margin: 4px 0 0 0; font-size: 14px;">Received via creetadevs.com</p>
            </div>
            <table style="width: 100%; border-collapse: collapse; margin-bottom: 24px;">
              <tr>
                <td style="padding: 8px 0; color: #64748b; font-weight: 600; width: 140px;">Client Name:</td>
                <td style="padding: 8px 0; color: #0F172A; font-weight: bold;">${cleanName}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #64748b; font-weight: 600;">Email:</td>
                <td style="padding: 8px 0; color: #0F172A;"><a href="mailto:${cleanEmail}" style="color: #8C2B32;">${cleanEmail}</a></td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #64748b; font-weight: 600;">Project Type:</td>
                <td style="padding: 8px 0; color: #0F172A; font-weight: 600;">${cleanProjectType}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #64748b; font-weight: 600;">Submitted:</td>
                <td style="padding: 8px 0; color: #64748b;">${inquiryDetails.receivedAt}</td>
              </tr>
            </table>
            <div style="background: #FDF2F4; border-left: 4px solid #8C2B32; padding: 16px; border-radius: 4px;">
              <p style="margin: 0; font-weight: 600; color: #8C2B32; font-size: 14px;">Project Description:</p>
              <p style="margin: 8px 0 0 0; color: #0F172A; white-space: pre-wrap; line-height: 1.6;">${cleanMessage}</p>
            </div>
          </div>
        `,
      });

      // Optional auto-ack to user
      try {
        await transporter.sendMail({
          from: `"Creetadevs" <${smtpUser}>`,
          to: cleanEmail,
          subject: `We've received your project inquiry — Creetadevs`,
          html: `
            <div style="font-family: 'Manrope', Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 12px;">
              <h2 style="color: #8C2B32; margin-top: 0;">Thank You for Reaching Out, ${cleanName}!</h2>
              <p style="color: #0F172A; line-height: 1.6;">We have received your inquiry regarding <strong>${cleanProjectType}</strong>. Our engineering team in Kolkata is reviewing your requirements and will reply within 24 hours.</p>
              <p style="color: #64748b; font-size: 14px; margin-top: 24px;">Best regards,<br/>The Creetadevs Team<br/><a href="https://creetadevs.com" style="color: #8C2B32;">creetadevs.com</a></p>
            </div>
          `,
        });
      } catch (autoAckErr) {
        console.warn('Auto-ack email could not be sent:', autoAckErr.message);
      }
    } else {
      console.log('ℹ️ [Vercel Function] SMTP credentials not set. Inquiry logged to console.');
    }

    return res.status(200).json({
      success: true,
      message: 'Thank you! Your project inquiry has been sent successfully. We will get back to you within 24 hours.',
    });
  } catch (error) {
    console.error('Contact endpoint error:', error);
    return res.status(500).json({
      success: false,
      error: `An unexpected error occurred while sending your message. Please try again or email us directly at ${process.env.CONTACT_EMAIL || 'hello@creetadevs.com'}`,
    });
  }
}
