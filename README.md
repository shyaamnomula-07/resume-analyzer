# AI Resume Analyzer

**Live demo:** https://resume-analyzer-zsz9.onrender.com

Compares a PDF resume with a job description and shows matched skills (with resume evidence), missing skills and suggested changes.

The first load can take about a minute. Please use a made-up resume: the file is sent to Google's Gemini API.

## Tech stack

React, Vite, Node.js, Express, Gemini API, Render

## Run locally (Node.js 20 or newer)

Create a Gemini API key in Google AI Studio.

Terminal 1:

    cd server
    npm install
    copy .env.example .env     # macOS/Linux: cp
    # set GEMINI_API_KEY in .env
    npm start

Terminal 2:

    cd client
    npm install
    npm run dev

Open the address Vite prints.
