# Resume Analyzer

A full-stack application that leverages AI to analyze resumes, provide feedback, and help candidates prepare for interviews.

## Project Structure

This repository is organized into a full-stack monorepo structure:

- **`Frontend/`**: A React single-page application built with Vite.
- **`Backend/`**: A Node.js and Express RESTful API server.

## Tech Stack

### Frontend
- **Framework**: React 19, Vite
- **Routing**: React Router
- **Styling**: Sass / CSS
- **HTTP Client**: Axios

### Backend
- **Server**: Node.js, Express 5
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT, BcryptJS
- **AI Integration**: Google GenAI (`@google/genai`)
- **Document Processing**: Puppeteer, PDF-Parse
- **Validation**: Zod

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- MongoDB instance (local or Atlas)
- Google Gemini API Key

### Backend Setup
1. Navigate to the `Backend` directory:
   ```bash
   cd Backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `Backend` directory and add your environment variables. You will likely need:
   ```env
   PORT=3000
   MONGODB_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   GEMINI_API_KEY=your_gemini_api_key
   ```
4. Start the backend development server:
   ```bash
   npm run dev
   ```

### Frontend Setup
1. Open a new terminal and navigate to the `Frontend` directory:
   ```bash
   cd Frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```

## Features
- **User Authentication**: Secure login and registration flows.
- **Resume Parsing**: Extract text from PDF resumes.
- **AI Feedback**: Analyze parsed resumes to generate detailed interview feedback, questions, and insights.
- **Report History**: Save and view past resume analysis reports.
