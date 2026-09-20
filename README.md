# Creetadevs — Technology Services & Software Development

Modern web platform for Creetadevs, featuring interactive 3D WebGL animations, high-conversion contact inquiries, and responsive mobile-first UI.

---

## 📁 Project Architecture

The project is structured into two clean directories:

```text
creetadevs/
├── frontend/                  # Client-side React 19 + TypeScript + Vite + Tailwind CSS
│   ├── public/                # Static assets, branding logo & project images
│   ├── src/                   # React components, pages & styles
│   ├── index.html             # Application entry point with Manrope typography
│   ├── package.json           # Frontend dependencies and scripts
│   ├── tsconfig.json          # TypeScript configuration
│   └── vite.config.ts         # Vite configuration with /api backend proxy
│
├── backend/                   # Node.js + Express API Server
│   ├── index.js               # Express server, inquiry rate limiting & Nodemailer
│   ├── package.json           # Backend dependencies and scripts
│   └── .env.example           # SMTP & server environment variable template
│
├── package.json               # Root workspace orchestrator for concurrent execution
├── .gitignore
└── README.md
```

---

## 🚀 Getting Started

### 1. Install Dependencies
Run from the root directory:
```bash
npm install
```

### 2. Run Both Frontend and Backend Concurrently
```bash
npm run dev
# or
npm run start
```
- **Frontend App**: `http://localhost:5173`
- **Backend API**: `http://localhost:5000`

### 3. Individual Commands
- **Frontend Only**: `npm run dev:frontend` (or `cd frontend && npm run dev`)
- **Backend Only**: `npm run dev:backend` (or `cd backend && npm run dev`)
- **Build Production Bundle**: `npm run build` (or `cd frontend && npm run build`)
