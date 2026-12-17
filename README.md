# AI Resume Analyzer & Interview Preparation Platform

An AI-powered full-stack web application that analyzes resumes against job descriptions and generates personalized interview preparation reports using Google Gemini AI.

## Overview

The AI Resume Analyzer helps job seekers understand how well their resumes match a target job description, identify skill gaps, and prepare for technical and behavioral interviews.

Users can upload their resumes in PDF format, provide a job description and self-description, and receive an AI-generated interview preparation report.

## Features

- **Resume Upload:** Upload resumes in PDF format.
- **AI Resume Analysis:** Analyze resume information against a job description.
- **Match Score:** Receive a resume-to-job compatibility score.
- **Technical Interview Questions:** Generate relevant technical questions with explanations and suggested answers.
- **Behavioral Interview Questions:** Prepare for behavioral interviews.
- **Skill Gap Analysis:** Identify missing or underdeveloped skills.
- **Preparation Plan:** Generate a structured, day-wise interview preparation plan.
- **User Authentication:** Register and log in securely.
- **Report Generation:** Generate interview reports based on AI analysis.

## Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend |
| Vite | Frontend development |
| JavaScript | Application logic |
| SCSS | Styling |
| Node.js | Backend runtime |
| Express.js | REST API |
| MongoDB | Database |
| Mongoose | Database modeling |
| Google Gemini AI | AI-powered analysis |
| Zod | Response schema validation |
| Multer | PDF file uploads |
| PDF Parse | Resume text extraction |
| JWT | Authentication |

## Project Structure

```text
GEN-AI_RESUME-ANALYZER-PROJECT/
│
├── Backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   └── services/
│   ├── server.js
│   └── package.json
│
├── Frontend/
│   ├── src/
│   │   ├── features/
│   │   │   ├── auth/
│   │   │   └── interview/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
└── README.md
```

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/Yuvrajjodha01/GEN-AI_RESUME-ANAYLZER-PROJECT.git

cd GEN-AI_RESUME-ANAYLZER-PROJECT
```

### 2. Backend Setup

```bash
cd Backend
npm install
```

Create a `.env` file inside the Backend directory.

Add the required environment variables:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GOOGLE_GENAI_API_KEY=your_gemini_api_key
```

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd Frontend
npm install
npm run dev
```

Open the local development URL provided by Vite.

## Application Workflow

1. User registers or logs in.
2. User uploads a resume in PDF format.
3. User enters a job description and self-description.
4. Backend extracts text from the uploaded PDF.
5. Extracted resume content is sent to Google Gemini AI.
6. Gemini generates a structured interview preparation report.
7. The report is stored in MongoDB.
8. The frontend displays the generated report.

## AI-Generated Report Includes

- Job match score
- Technical interview questions
- Behavioral interview questions
- Skill gaps with severity levels
- Day-wise preparation plan
- Target job title

## Future Improvements

- Resume improvement suggestions
- Multiple resume format support
- Downloadable PDF reports
- More detailed skill matching
- Interview practice with AI
- Deployment and production optimization

## Security

- Keep API keys and database credentials in environment variables.
- Never commit `.env` files.
- Use `.env.example` to document required configuration without exposing secrets.

## Author

**Yuvraj Singh Jodha**

Full Stack Developer

[GitHub Profile](https://github.com/Yuvrajjodha01)

---

If you find this project useful, consider giving the repository a star!
