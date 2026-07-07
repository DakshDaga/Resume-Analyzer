# 📄 AI Resume Analyzer & Interview Strategist

An advanced, full-stack AI-powered career assistant that parses resumes, evaluates candidate qualifications against target job descriptions, generates comprehensive mock interview prep kits, and builds custom ATS-optimized resumes compiled directly to PDF.

---

## 🌟 Key Features

### 1. Secure Authentication & Session Management
- **Stateless Authentication:** Secure user registration and login using industry-standard **JWT (JSON Web Tokens)** and **BcryptJS** for strong password hashing.
- **Token Blacklisting:** Instant session termination and enhanced security via a persistent database-backed JWT blacklist lookup on user logout.
- **Protected Routing:** Strict frontend layout guards to secure dashboard paths and verify token validity before loading dynamic views.

### 2. In-Memory PDF Parsing
- **Zero-Storage Overhead:** Uploaded PDF resumes are parsed in-memory using `pdf-parse`, eliminating the need for local disk storage or complex cloud storage pipelines during the parsing stage.
- **Fail-Safe Fallback:** Candidates can input a quick textual self-description if they do not have their resume document immediately available.

### 3. Structured AI Interview Strategy Generator
- **Gemini 2.5 Flash Engine:** Integrated with the official `@google/genai` SDK to evaluate resumes against target job descriptions.
- **Type-Safe Structured Output:** Uses Gemini's native **JSON Schema mode** (`responseSchema`) to enforce strict type structures and response contracts. This eliminates JSON parsing errors and guarantees consistent response layouts.
- **Custom Prep Kits:** Generates tailored technical questions (at least 5), behavioral questions (at least 5) with intention analysis and model answers, a detailed skill gap assessment categorized by severity (low, medium, high), and a custom **7-day interview preparation roadmap**.

### 4. Dynamic ATS-Optimized Resume Compiler
- **Tailored Compilation:** Instructs the AI model to write clean, ATS-compliant, semantic HTML structures optimized for the target job description.
- **Headless Chrome PDF Rendering:** Compiles generated HTML layouts into print-ready A4 PDF documents using **Puppeteer** and **Chromium** (`@sparticuz/chromium`), downloading straight to the user's local machine.

---

## 🏗️ System Architecture

### 1. End-to-End Analysis Pipeline
The flow below illustrates how a user's resume and target job description are processed, analyzed, and stored:

```mermaid
sequenceDiagram
    autonumber
    actor User as Candidate
    participant FE as React Frontend
    participant BE as Express Backend
    participant DB as MongoDB (Atlas)
    participant Gemini as Gemini 2.5 Flash

    User->>FE: Upload Resume (PDF) + Job Description
    FE->>BE: POST /api/interview (Multipart Form Data)
    Note over BE: Parse PDF buffer in-memory via pdf-parse
    BE->>Gemini: Request report with strict JSON Schema
    Gemini-->>BE: Return validated structured JSON response
    BE->>DB: Store report metadata in InterviewReport collection
    BE-->>FE: HTTP 201 (Created Report ID)
    FE->>User: Display Strategy (Questions, Skill Gaps, 7-Day Roadmap)
```

### 2. Resume Tailoring & PDF Generation Compiler
The diagram below details the dynamic HTML compilation and headless browser printing workflow:

```mermaid
sequenceDiagram
    autonumber
    actor User as Candidate
    participant FE as React Frontend
    participant BE as Express Backend
    participant Gemini as Gemini 2.5 Flash
    participant Chrome as Headless Puppeteer (Chromium)

    User->>FE: Click "Download Tailored Resume"
    FE->>BE: POST /api/interview/resume/pdf/:reportId
    BE->>Gemini: Prompt tailored resume (Output raw semantic HTML)
    Gemini-->>BE: Return HTML content string
    BE->>Chrome: Launch Headless Browser & Load HTML content
    Chrome-->>BE: Render A4 Print Document & Output Binary Buffer
    BE-->>FE: Stream PDF binary (Content-Type: application/pdf)
    FE->>User: Trigger browser PDF download
```

---

## 💻 Tech Stack

### Frontend Architecture
- **Framework:** React 19 (Vite)
- **Routing:** React Router v7
- **Styling:** SCSS & Vanilla CSS (custom variables, modern dark-themed dashboard grid)
- **HTTP Client:** Axios with credentials configuration

### Backend Infrastructure
- **Runtime & Framework:** Node.js, Express 5
- **Database:** MongoDB with Mongoose ODM (Object Document Mapper)
- **Document Processing:** Puppeteer & `@sparticuz/chromium` (Headless browser engine), `pdf-parse` (In-memory parser)
- **API Security:** BcryptJS (Password cryptography), JSON Web Tokens (Session security)
- **AI Orchestration:** Official Google GenAI SDK (`@google/genai`), Zod Schema mapping

---

## 📂 Codebase Structure

The project is organized as a full-stack monorepo:

```
├── Backend/
│   ├── src/
│   │   ├── config/          # Database connections
│   │   ├── controllers/     # Route logic handlers (auth, interview)
│   │   ├── middlewares/     # Auth checks, file-upload handlers
│   │   ├── models/          # Mongoose database schemas
│   │   ├── routes/          # Express API route endpoints
│   │   ├── services/        # Third-party logic (Gemini API & Puppeteer)
│   │   └── app.js           # Server application initialization
│   ├── server.js            # Entry-point script
│   └── package.json
│
├── Frontend/
│   ├── src/
│   │   ├── features/
│   │   │   ├── auth/        # Login, Register, Auth Context, Guards
│   │   │   └── interview/   # Home, Report Dashboard, Custom PDF hook
│   │   ├── app.routes.jsx   # Client-side router configuration
│   │   ├── App.jsx          # Root UI component wrapper
│   │   └── main.jsx         # App bootstrapping
│   ├── vite.config.js       # Vite configuration
│   └── package.json
```

---

## 🗄️ Database Schemas

### User Model
```javascript
{
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true }
}
```

### InterviewReport Model
Stores user-specific reports mapping out skill gaps, customizable prep roadmaps, and mock interview questions.
```javascript
{
  user: { type: mongoose.Schema.Types.ObjectId, ref: "users" },
  title: { type: String, required: true },
  jobDescription: { type: String, required: true },
  resume: { type: String },
  selfDescription: { type: String },
  matchScore: { type: Number, min: 0, max: 100 },
  technicalQuestions: [{
    question: String,
    intention: String,
    answer: String
  }],
  behavioralQuestions: [{
    question: String,
    intention: String,
    answer: String
  }],
  skillGaps: [{
    skill: String,
    severity: { type: String, enum: ["low", "medium", "high"] }
  }],
  preparationPlan: [{
    day: Number,
    focus: String,
    tasks: [String]
  }]
}
```

---

## 📡 API Endpoints

### Authentication
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| **POST** | `/api/auth/register` | Public | Register new user accounts. Returns JWT payload. |
| **POST** | `/api/auth/login` | Public | Authenticate credentials. Returns session token. |
| **GET** | `/api/auth/logout` | Public | Terminate session & blacklist JWT active token. |
| **GET** | `/api/auth/get-me` | Private | Retrieve authentic details of the currently logged-in user. |

### Interview Analyzer & Resume Compiler
| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| **POST** | `/api/interview/` | Private | Generate report using file upload (resume) and request body. |
| **GET** | `/api/interview/` | Private | Fetch summary logs of all past reports for the logged-in user. |
| **GET** | `/api/interview/report/:interviewId` | Private | Fetch detailed schema of a single interview strategy report. |
| **POST** | `/api/interview/resume/pdf/:interviewReportId` | Private | Tailor resume in HTML, render PDF using Puppeteer, and return attachment stream. |

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18.0.0 or higher)
- MongoDB instance running locally or on Atlas Cloud
- Google Gemini API Key from Google AI Studio

### Step-by-Step Installation

#### 1. Clone the Repository
```bash
git clone https://github.com/DakshDaga/Resume-Analyzer.git
cd Resume-Analyzer
```

#### 2. Backend Setup
1. Navigate to the server folder:
   ```bash
   cd Backend
   ```
2. Install standard dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file containing environment-specific configurations:
   ```env
   PORT=3000
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_super_secure_jwt_secret_key
   GOOGLE_GENAI_API_KEY=your_gemini_api_studio_key
   ```
4. Spin up the development server:
   ```bash
   npm run dev
   ```

#### 3. Frontend Setup
1. Open a new shell and navigate to the client folder:
   ```bash
   cd ../Frontend
   ```
2. Install standard packages:
   ```bash
   npm install
   ```
3. Boot up the Vite compiler:
   ```bash
   npm run dev
   ```
4. Access the web client locally at `http://localhost:5173`.

---

## 🔮 Production Readiness & Future Optimizations
If deploying this platform to handle heavy user traffic at scale, the following architectural upgrades would be recommended:
1. **Redis Caching Tier:** Cache frequently queried reports and identical job descriptions to drastically reduce calls to Gemini API, lowering latency and operation costs.
2. **Object Storage Service (Amazon S3):** Persist uploaded resumes and generated PDF files in secure bucket storage rather than relying on dynamic compilation on-the-fly, reducing server CPU overhead.
3. **Distributed Worker System (BullMQ):** Offload time-consuming Puppeteer PDF generation and large AI generation tasks to a background worker queue, freeing up the Express event loop to handle web requests instantly.
4. **Docker Containerization:** Package backend and frontend in multi-stage Docker builds to ensure consistent execution environments across staging and cloud provider deployments (like Vercel, Render, or AWS ECS).
