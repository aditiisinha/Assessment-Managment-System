# Assessment Management System

A full-stack assignment implementing:
- User authentication (signup/login)
- Configuration-driven PDF report generation (no code changes for new assessment types)
- React + Tailwind frontend skeleton to test authentication and report generation

## Project Structure

```
assessment-report-system/
├─ backend/
│  ├─ src/
│  │  ├─ app.ts
│  │  ├─ server.ts
│  │  ├─ routes/
│  │  │  ├─ auth.ts
│  │  │  └─ report.ts
│  │  ├─ controllers/
│  │  │  ├─ authController.ts
│  │  │  └─ reportController.ts
│  │  ├─ services/
│  │  │  ├─ pdfService.ts
│  │  │  ├─ templateService.ts
│  │  │  └─ configService.ts
│  │  ├─ config/
│  │  │  ├─ registry.json
│  │  │  ├─ as_hr_02.config.json
│  │  │  └─ as_card_01.config.json
│  │  ├─ templates/
│  │  │  ├─ base.hbs
│  │  │  ├─ hr02.hbs
│  │  │  └─ card01.hbs
│  │  ├─ data/
│  │  │  ├─ data.js
│  │  │  └─ users.json
│  │  └─ utils/
│  │     └─ jsonpathUtil.ts
│  ├─ package.json
│  └─ tsconfig.json
├─ frontend/
│  ├─ src/
│  │  ├─ App.jsx
│  │  ├─ pages/
│  │  │  ├─ Login.jsx
│  │  │  └─ Signup.jsx
│  │  └─ components/
│  │     └─ GenerateReportForm.jsx
│  └─ package.json
├─ generated_pdfs/
│  └─ .gitkeep
└─ README.md
```

## Backend

- Node.js + TypeScript + Express
- Puppeteer + Handlebars for HTML->PDF
- jsonpath-plus for dynamic field resolution
- Config files define sections, fields, templates, and classification ranges
- JWT + bcrypt auth

### Setup

1) Install backend deps
```
cd backend
npm install
```

2) Create environment
```
copy .env.example .env
```
Then set `JWT_SECRET` in `.env`.

3) Run dev server
```
npm run dev
```
Backend listens on http://localhost:3001

### API

- POST /auth/signup { email, password }
- POST /auth/login { email, password }
- POST /generate-report { session_id } (Authorization: Bearer <token>)

Generates a PDF to `generated_pdfs/<session_id>_<timestamp>.pdf` and returns JSON with path.

## Frontend (skeleton)

React + Tailwind skeleton components only. You can wire this into a Vite/CRA app. Components show how to call auth and report endpoints.

## How to add a new assessment type (no code changes)

- Add a new config file under `backend/src/config/<assessment_id>.config.json` describing template, sections, fields and classifications.
- Register it in `backend/src/config/registry.json`.
- Drop a sample record with that `assessment_id` into `backend/src/data/data.js` keyed by `session_id`.
- Call `/generate-report?session_id=...`.

## Demo Checklist

- Signup → Login → copy token
- POST `/generate-report` with `session_id=session_001` and `session_002`
- Verify PDFs appear in `generated_pdfs/`
- Change a classification range or add a field in config and re-generate to show flexibility.
