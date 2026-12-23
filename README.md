# ResumeAI – Your First Resume, Made Smarter

An AI-powered, ATS-friendly resume builder designed specifically for college students, freshers, and entry-level job seekers. Built with the MERN stack and Google Gemini API to help users turn academic projects and coursework into polished, recruiter-ready resumes—without inventing fake metrics or experience.

## Live Demo
- **Frontend:** `https://your-app.vercel.app` *(update after deployment)*
- **Backend API:** `https://your-api.onrender.com` *(update after deployment)*

## Features
- **Secure Authentication:** Registration, login, logout, and protected routes using JWT stored in `HttpOnly` cookies and `bcryptjs` password hashing.
- **SaaS Dashboard:** Create, duplicate, delete, and track completion progress across multiple resumes from one workspace.
- **Two-Panel Live Editor:** Edit all 9 resume sections (Personal Info, Summary, Education, Categorized Skills, Projects, Internships, Experience, Certifications, Achievements) with real-time preview and debounced auto-save (1.5s).
- **Section Rearrangement:** Reorder sections dynamically (e.g., move *Projects* above *Experience* for fresher roles).
- **5 Designer Templates:** Switch live between *Fresher Resume*, *Minimal ATS-Friendly*, *Software Developer*, *Modern Professional*, and *Experienced Professional* with custom accent colors and fonts.
- **True Vector PDF Export:** One-click A4 PDF downloads via `@react-pdf/renderer` with selectable text and clickable hyperlinks.
- **Google Gemini AI Assistant (Zero-Hallucination Guardrails):**
  - **AI Summary Generator:** Synthesizes a concise summary strictly from your education, skills, and projects.
  - **AI Project Bullet Generator:** Rewrites rough notes into crisp, action-verb resume bullets.
  - **5-Question Project Understanding Wizard:** Generates a project overview, resume bullets, skills, and likely technical interview questions.

## Tech Stack
- **Frontend:** React (Vite), Tailwind CSS, Redux Toolkit, React Router, Axios, React Hook Form, Lucide Icons, `@react-pdf/renderer`
- **Backend:** Node.js, Express.js, MongoDB, Mongoose, JWT (`HttpOnly` cookies), `bcryptjs`, Helmet, `express-rate-limit`
- **AI:** Google Gemini API (`@google/genai`)

## Folder Structure
```text
resume-ai/
├── client/          # React + Vite frontend
├── server/          # Node.js + Express + MongoDB backend
├── .gitignore
└── README.md
```

## Local Setup

### 1. Clone the repository
```bash
git clone [https://github.com/](https://github.com/)<your-username>/resume-ai.git
cd resume-ai
```

### 2. Setup Backend (`server/`)
```bash
cd server
npm install
```
Create `server/.env`:
```env
PORT=5000
NODE_ENV=development
MONGO_URI=your_mongodb_atlas_uri
JWT_SECRET=your_random_secret_key
JWT_EXPIRE=7d
CLIENT_URL=http://localhost:5173
GEMINI_API_KEY=your_google_ai_studio_api_key
GEMINI_MODEL=gemini-3.5-flash-lite
```
Start the backend:
```bash
npx nodemon
```

### 3. Setup Frontend (`client/`)
```bash
cd ../client
npm install
```
Create `client/.env`:
```env
VITE_API_URL=http://localhost:5000/api
```
Start the frontend:
```bash
npm run dev
```

## Roadmap
- [x] Core Auth, Dashboard, 9-Section Editor & Auto-Save
- [x] 5 Templates, Live Customization & Vector PDF Export
- [x] Google Gemini AI Writing Assistant & Project Wizard
- [ ] ATS Resume Checker
- [ ] Job Description Keyword Matcher