# Creetadevs — Technology Services & Software Development

Modern web platform for Creetadevs built with React 19, TypeScript, Vite, Tailwind CSS, and a Vercel Serverless Function for SMTP contact form delivery.

## Project Structure

```text
├── api/
│   └── contact.ts      # Vercel Serverless Function (Nodemailer + SMTP)
├── public/             # Static assets & branding images
├── src/                # React components, styles & 3D scenes
├── index.html          # Application entry point
├── package.json        # Dependencies and scripts
├── vite.config.ts      # Vite config + local /api/contact dev middleware
└── .env.example        # Environment variable template
```

## Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment variables**
   Copy `.env.example` to `.env` and fill in your domain mailbox SMTP details.

3. **Run locally**
   ```bash
   npm run dev
   ```
   Opens at `http://localhost:3000` with `/api/contact` handled automatically.

4. **Build & lint**
   ```bash
   npm run lint
   npm run build
   ```

## Deploying to Vercel

1. Import the repository into Vercel (framework preset: **Vite**, build command: `npm run build`, output directory: `dist`).
2. Add your environment variables in **Vercel Project Settings → Environment Variables**:
   - `VITE_CONTACT_EMAIL`
   - `CONTACT_EMAIL`
   - `SMTP_HOST`
   - `SMTP_PORT` (`465` for SSL or `587` for STARTTLS)
   - `SMTP_USER`
   - `SMTP_PASSWORD`
3. Deploy — Vercel automatically serves the Vite app and runs `api/contact.ts` at `/api/contact`.
