import type { IncomingMessage, ServerResponse } from 'node:http';
import nodemailer from 'nodemailer';

interface ContactRequest extends IncomingMessage {
  body?: unknown;
}

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  projectType?: unknown;
  message?: unknown;
  honeypot?: unknown;
}

const rateLimitMap = new Map<string, { count: number; firstRequest: number }>();
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 15;
const MAX_BODY_BYTES = 10 * 1024;
const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const INDIAN_PHONE_REGEX = /^(?:\+91\s*)?(\d{10})$/;
const COMPANY_PHONE_DISPLAY = '+91 8328796973';
const COMPANY_PHONE_LINK = '+918328796973';

const sanitizeInput = (str: unknown): string => {
  if (typeof str !== 'string') return '';
  return str.trim().replace(/[<>]/g, '');
};

const sendJson = (res: ServerResponse, statusCode: number, payload: Record<string, unknown>) => {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(payload));
};

const getClientIp = (req: IncomingMessage): string => {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.socket?.remoteAddress || 'unknown';
};

const isRateLimited = (ip: string): boolean => {
  const now = Date.now();
  const record = rateLimitMap.get(ip) || { count: 0, firstRequest: now };

  if (now - record.firstRequest > RATE_LIMIT_WINDOW_MS) {
    record.count = 1;
    record.firstRequest = now;
  } else {
    record.count += 1;
  }

  rateLimitMap.set(ip, record);
  return record.count > MAX_REQUESTS_PER_WINDOW;
};

const readJsonBody = async (req: ContactRequest): Promise<ContactPayload> => {
  if (req.body !== undefined) {
    if (typeof req.body === 'string') {
      return JSON.parse(req.body || '{}') as ContactPayload;
    }
    if (typeof req.body === 'object' && req.body !== null) {
      return req.body as ContactPayload;
    }
    return {};
  }

  return new Promise((resolve, reject) => {
    let raw = '';
    let size = 0;

    req.on('data', (chunk: Buffer | string) => {
      size += typeof chunk === 'string' ? Buffer.byteLength(chunk) : chunk.length;
      if (size > MAX_BODY_BYTES) {
        reject(new Error('PAYLOAD_TOO_LARGE'));
        req.destroy();
        return;
      }
      raw += chunk.toString();
    });

    req.on('end', () => {
      try {
        resolve(JSON.parse(raw || '{}') as ContactPayload);
      } catch {
        reject(new Error('INVALID_JSON'));
      }
    });

    req.on('error', reject);
  });
};

export default async function handler(req: ContactRequest, res: ServerResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return sendJson(res, 405, { success: false, error: 'Method not allowed.' });
  }

  const clientIp = getClientIp(req);
  if (isRateLimited(clientIp)) {
    return sendJson(res, 429, {
      success: false,
      error: 'Too many requests from this IP. Please wait a few minutes before trying again.',
    });
  }

  try {
    const body = await readJsonBody(req);
    const { name, email, phone, projectType, message, honeypot } = body;

    // Honeypot spam check
    if (typeof honeypot === 'string' && honeypot.length > 0) {
      return sendJson(res, 200, { success: true, message: 'Message received.' });
    }

    const cleanName = sanitizeInput(name);
    const cleanEmail = sanitizeInput(email);
    const cleanPhone = sanitizeInput(phone);
    const phoneMatch = cleanPhone.match(INDIAN_PHONE_REGEX);
    const formattedPhone = phoneMatch ? `+91 ${phoneMatch[1]}` : '';
    const telPhone = phoneMatch ? `+91${phoneMatch[1]}` : '';
    const cleanProjectType = sanitizeInput(projectType);
    const cleanMessage = sanitizeInput(message);

    const errors: string[] = [];
    if (!cleanName || cleanName.length < 2) {
      errors.push('Name must be at least 2 characters.');
    }
    if (cleanName.length > 100) {
      errors.push('Name must be 100 characters or fewer.');
    }
    if (!cleanEmail || !EMAIL_REGEX.test(cleanEmail)) {
      errors.push('Please provide a valid email address.');
    }
    if (!cleanPhone) {
      errors.push('Please provide your 10-digit phone number.');
    } else if (!phoneMatch) {
      errors.push('Please provide a valid 10-digit Indian phone number (digits only).');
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
      return sendJson(res, 400, { success: false, error: errors.join(' ') });
    }

    const contactEmail = process.env.CONTACT_EMAIL || 'info@creetadevs.com';
    const smtpHost = process.env.SMTP_HOST;
    const smtpUser = process.env.SMTP_USER;
    const smtpPass = process.env.SMTP_PASSWORD;
    const smtpPort = parseInt(process.env.SMTP_PORT || '587', 10);
    const siteUrl = (
      process.env.SITE_URL ||
      (process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
        : 'https://creetadevs.com')
    ).replace(/\/+$/, '');

    const receivedAt = new Date().toLocaleString('en-US', { timeZone: 'Asia/Kolkata' }) + ' IST';

    console.log('[Creetadevs Inquiry Received]', {
      name: cleanName,
      email: cleanEmail,
      phone: formattedPhone,
      projectType: cleanProjectType,
      message: cleanMessage,
      receivedAt,
    });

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
                <td style="padding: 8px 0; color: #64748b; font-weight: 600;">Phone:</td>
                <td style="padding: 8px 0; color: #0F172A;"><a href="tel:${telPhone}" style="color: #8C2B32; font-weight: 600;">${formattedPhone}</a></td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #64748b; font-weight: 600;">Project Type:</td>
                <td style="padding: 8px 0; color: #0F172A; font-weight: 600;">${cleanProjectType}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #64748b; font-weight: 600;">Submitted:</td>
                <td style="padding: 8px 0; color: #64748b;">${receivedAt}</td>
              </tr>
            </table>
            <div style="background: #FDF2F4; border-left: 4px solid #8C2B32; padding: 16px; border-radius: 4px;">
              <p style="margin: 0; font-weight: 600; color: #8C2B32; font-size: 14px;">Project Description:</p>
              <p style="margin: 8px 0 0 0; color: #0F172A; white-space: pre-wrap; line-height: 1.6;">${cleanMessage}</p>
            </div>
          </div>
        `,
      });

      try {
        await transporter.sendMail({
          from: `"Creetadevs" <${smtpUser}>`,
          to: cleanEmail,
          subject: `We've received your project inquiry — Creetadevs`,
          html: `
            <div style="font-family: 'Manrope', Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e2e8f0; border-radius: 16px; background: #ffffff;">
              <h2 style="color: #8C2B32; margin-top: 0; margin-bottom: 12px;">Thank You for Reaching Out, ${cleanName}!</h2>
              <p style="color: #0F172A; line-height: 1.6; margin: 0 0 16px 0;">We have received your inquiry regarding <strong>${cleanProjectType}</strong>. Our engineering team is reviewing your requirements and will reply within 24 hours.</p>
              <p style="color: #475569; font-size: 14px; line-height: 1.6; margin: 0 0 24px 0;">Need to reach us urgently? Reply directly to this email or connect with us on WhatsApp.</p>

              <!-- Custom Company Banner -->
              <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-collapse: collapse; background: #0F172A; border-radius: 14px; overflow: hidden; border: 1px solid #1e293b;">
                <tr>
                  <td style="height: 4px; background: #8C2B32; font-size: 0; line-height: 0;">&nbsp;</td>
                </tr>
                <tr>
                  <td style="padding: 20px;">
                    <table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-collapse: collapse;">
                      <tr>
                        <td width="76" valign="middle" style="padding-right: 16px;">
                          <img src="${siteUrl}/3d-logo.png" alt="Creetadevs Logo" width="64" height="64" style="display: block; width: 64px; height: 64px; object-fit: contain; border-radius: 12px; background: #ffffff; padding: 4px;" />
                        </td>
                        <td valign="middle">
                          <div style="font-size: 19px; font-weight: 800; color: #ffffff; letter-spacing: -0.02em; line-height: 1.2;">Creetadevs</div>
                          <div style="display: inline-block; margin-top: 4px; margin-bottom: 10px; padding: 2px 8px; border-radius: 999px; background: #8C2B32; color: #ffffff; font-size: 11px; font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase;">Software Company</div>
                          <table role="presentation" cellpadding="0" cellspacing="0" style="border-collapse: collapse; font-size: 12px; line-height: 1.6; color: #cbd5e1;">
                            <tr>
                              <td style="padding: 1px 10px 1px 0; color: #94a3b8; font-weight: 600;">Email:</td>
                              <td style="padding: 1px 0;"><a href="mailto:${contactEmail}" style="color: #fda4af; text-decoration: none; font-weight: 600;">${contactEmail}</a></td>
                            </tr>
                            <tr>
                              <td style="padding: 1px 10px 1px 0; color: #94a3b8; font-weight: 600;">Phone:</td>
                              <td style="padding: 1px 0;"><a href="tel:${COMPANY_PHONE_LINK}" style="color: #ffffff; text-decoration: none; font-weight: 600;">${COMPANY_PHONE_DISPLAY}</td>
                            </tr>
                            <tr>
                              <td style="padding: 1px 10px 1px 0; color: #94a3b8; font-weight: 600;">Website:</td>
                              <td style="padding: 1px 0;"><a href="https://creetadevs.com" style="color: #fda4af; text-decoration: none; font-weight: 600;">creetadevs.com</a></td>
                            </tr>
                          </table>
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </div>
          `,
        });
      } catch (autoAckErr) {
        const errMsg = autoAckErr instanceof Error ? autoAckErr.message : String(autoAckErr);
        console.warn('Auto-ack email could not be sent:', errMsg);
      }
    } else {
      console.log('ℹ️ [Dev Mode] SMTP credentials not set. Inquiry logged above.');
    }

    return sendJson(res, 200, {
      success: true,
      message: 'Thank you! Your project inquiry has been sent successfully. We will get back to you within 24 hours.',
    });
  } catch (error) {
    if (error instanceof Error) {
      if (error.message === 'PAYLOAD_TOO_LARGE') {
        return sendJson(res, 413, { success: false, error: 'Request payload is too large.' });
      }
      if (error.message === 'INVALID_JSON') {
        return sendJson(res, 400, { success: false, error: 'Invalid JSON request body.' });
      }
    }
    console.error('Contact endpoint error:', error);
    return sendJson(res, 500, {
      success: false,
      error: `An unexpected error occurred while sending your message. Please try again or email us directly at ${process.env.CONTACT_EMAIL || 'info@creetadevs.com'}`,
    });
  }
}
