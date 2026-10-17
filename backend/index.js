import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import nodemailer from 'nodemailer';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Security: CORS configuration
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:5173',
  methods: ['GET', 'POST'],
  allowedHeaders: ['Content-Type']
}));

// Body parsing with size limit
app.use(express.json({ limit: '10kb' }));

// Simple in-memory rate limiter (15 requests per 15 minutes per IP)
const rateLimitMap = new Map();
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 15;

const rateLimiter = (req, res, next) => {
  const ip = req.ip || req.connection.remoteAddress || 'unknown';
  const now = Date.now();

  const record = rateLimitMap.get(ip) || { count: 0, firstRequest: now };

  if (now - record.firstRequest > RATE_LIMIT_WINDOW_MS) {
    record.count = 1;
    record.firstRequest = now;
  } else {
    record.count += 1;
  }

  rateLimitMap.set(ip, record);

  if (record.count > MAX_REQUESTS_PER_WINDOW) {
    return res.status(429).json({
      success: false,
      error: 'Too many requests from this IP. Please wait a few minutes before trying again.'
    });
  }

  next();
};

// Sanitization helper
const sanitizeInput = (str) => {
  if (typeof str !== 'string') return '';
  return str.trim().replace(/[<>]/g, '');
};

// Email regex pattern
const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'Creetadevs API', timestamp: new Date().toISOString() });
});

// Contact Inquiry Endpoint
app.post('/api/contact', rateLimiter, async (req, res) => {
  try {
    const { name, email, projectType, message, honeypot } = req.body;

    // Honeypot spam check - bots often fill hidden fields
    if (honeypot && honeypot.length > 0) {
      // Silently discard spam but return success so bot doesn't retry
      return res.json({ success: true, message: 'Message received.' });
    }

    // Sanitize
    const cleanName = sanitizeInput(name);
    const cleanEmail = sanitizeInput(email);
    const cleanProjectType = sanitizeInput(projectType);
    const cleanMessage = sanitizeInput(message);

    // Server-side validation
    const errors = [];
    if (!cleanName || cleanName.length < 2) {
      errors.push('Name must be at least 2 characters.');
    }
    if (cleanName.length > 100) {
      errors.push('Name must be 100 characters or fewer.');
    }
    if (!cleanEmail || !EMAIL_REGEX.test(cleanEmail)) {
      errors.push('Please provide a valid email address.');
    }
    if (!cleanProjectType) {
      errors.push('Please select a project type.');
    }
    if (!cleanMessage || cleanMessage.length < 10) {
      errors.push('Message must be at least 10 characters.');
    }
    if (cleanMessage.length > 3000) {
      errors.push('Message is too long (maximum 3000 characters).');
    }

    if (errors.length > 0) {
      return res.status(400).json({
        success: false,
        error: errors.join(' ')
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
      receivedAt: new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }) + ' IST'
    };

    console.log('[Creetadevs Inquiry Received]', inquiryDetails);

    // If SMTP credentials are configured, send real email
    if (smtpHost && smtpUser && smtpPass) {
      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass
        }
      });

      // Email to Creetadevs admin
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
        `
      });

      // Optional: Send auto-acknowledgement to sender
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
          `
        });
      } catch (autoAckErr) {
        console.warn('Auto-ack email could not be sent:', autoAckErr.message);
      }
    } else {
      console.log('ℹ️ [Dev Mode] SMTP credentials not set in .env. Inquiry logged to console above.');
    }

    return res.status(200).json({
      success: true,
      message: 'Thank you! Your project inquiry has been sent successfully. We will get back to you within 24 hours.'
    });
  } catch (error) {
    console.error('Contact endpoint error:', error);
    return res.status(500).json({
      success: false,
      error: `An unexpected error occurred while sending your message. Please try again or email us directly at ${process.env.CONTACT_EMAIL || 'hello@creetadevs.com'}`
    });
  }
});

if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`🚀 Creetadevs Backend API running on http://localhost:${PORT}`);
  });
}

export default app;
