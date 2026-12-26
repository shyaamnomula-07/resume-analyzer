# AI Resume Analyzer

Compares a PDF resume with a job description: matched skills (with resume evidence), missing skills and suggestions.

## Setup (Node.js 20 or newer)

Terminal 1:

    cd server
    npm install express multer dotenv @anthropic-ai/sdk
    copy .env.example .env     # macOS/Linux: cp
    # put your Anthropic API key in .env
    npm start

Terminal 2:

    cd client
    npm install react react-dom
    npm install -D vite @vitejs/plugin-react
    npm run dev

Open the address Vite prints. Use a made-up resume for demos and screenshots.
