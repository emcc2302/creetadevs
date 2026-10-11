import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

function apiPlugin(): Plugin {
  return {
    name: 'creetadevs-api',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (!req.url) return next();
        const url = req.url.split('?')[0];

        if (url === '/api/health' && req.method === 'GET') {
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ status: 'ok', service: 'Creetadevs API', timestamp: new Date().toISOString() }));
          return;
        }

        if (url === '/api/contact' && req.method === 'POST') {
          let body = '';
          req.on('data', (chunk) => { body += chunk; });
          req.on('end', async () => {
            try {
              const data = JSON.parse(body || '{}');
              const { name, email, projectType, message, honeypot } = data;

              if (honeypot && honeypot.length > 0) {
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ success: true, message: 'Message received.' }));
                return;
              }

              const cleanName = (typeof name === 'string' ? name : '').trim().replace(/[<>]/g, '');
              const cleanEmail = (typeof email === 'string' ? email : '').trim().replace(/[<>]/g, '');
              const cleanProjectType = (typeof projectType === 'string' ? projectType : '').trim().replace(/[<>]/g, '');
              const cleanMessage = (typeof message === 'string' ? message : '').trim().replace(/[<>]/g, '');

              const errors: string[] = [];
              if (!cleanName || cleanName.length < 2) errors.push('Name must be at least 2 characters.');
              if (cleanName.length > 100) errors.push('Name must be 100 characters or fewer.');
              if (!cleanEmail || !/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(cleanEmail)) {
                errors.push('Please provide a valid email address.');
              }
              if (!cleanProjectType) errors.push('Please select a project type.');
              if (!cleanMessage || cleanMessage.length < 10) errors.push('Message must be at least 10 characters.');
              if (cleanMessage.length > 3000) errors.push('Message is too long (maximum 3000 characters).');

              if (errors.length > 0) {
                res.writeHead(400, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ success: false, error: errors.join(' ') }));
                return;
              }

              console.log('[Creetadevs Inquiry Received]', {
                name: cleanName,
                email: cleanEmail,
                projectType: cleanProjectType,
                message: cleanMessage,
                receivedAt: new Date().toISOString(),
              });

              const smtpHost = process.env.SMTP_HOST;
              const smtpUser = process.env.SMTP_USER;
              const smtpPass = process.env.SMTP_PASSWORD;
              const smtpPort = parseInt(process.env.SMTP_PORT || '587', 10);
              const contactEmail = process.env.CONTACT_EMAIL || 'hello@creetadevs.com';

              if (smtpHost && smtpUser && smtpPass) {
                try {
                  const nodemailer: any = await (Function('return import("nodemailer")')() as Promise<any>).catch(() => null);
                  if (nodemailer) {
                    const transporter = (nodemailer.default || nodemailer).createTransport({
                      host: smtpHost,
                      port: smtpPort,
                      secure: smtpPort === 465,
                      auth: { user: smtpUser, pass: smtpPass },
                    });

                    await transporter.sendMail({
                      from: `"Creetadevs Inquiries" <${smtpUser}>`,
                      to: contactEmail,
                      replyTo: cleanEmail,
                      subject: `New Project Inquiry: ${cleanProjectType} - ${cleanName}`,
                      text: cleanMessage,
                    });
                  }
                } catch (mailErr) {
                  console.warn('Could not send email via SMTP:', mailErr);
                }
              }

              res.writeHead(200, { 'Content-Type': 'application/json' });
              res.end(JSON.stringify({
                success: true,
                message: 'Thank you! Your project inquiry has been sent successfully. We will get back to you within 24 hours.',
              }));
            } catch {
              res.writeHead(500, { 'Content-Type': 'application/json' });
              res.end(JSON.stringify({
                success: false,
                error: 'An unexpected error occurred while processing your request.',
              }));
            }
          });
          return;
        }

        next();
      });
    },
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    apiPlugin(),
  ],
  server: {
    host: '0.0.0.0',
    port: 3000,
    allowedHosts: true,
  },
  preview: {
    host: '0.0.0.0',
    port: 3000,
    allowedHosts: true,
  },
  build: {
    outDir: '../dist',
    emptyOutDir: true,
  },
})
