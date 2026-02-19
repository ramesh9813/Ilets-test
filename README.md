# IELTS Prep App

A full-stack application for IELTS practice and evaluation using AI.

## Tech Stack

- **Frontend**: Vite + React, Formik, Chart.js, Axios
- **Backend**: Node.js, Express, Sequelize (SQLite), OpenRouter (LLM)

## Setup

1.  **Clone the repository.**

2.  **Backend Setup**:
    ```bash
    cd backend
    npm install
    # Create .env file with:
    # PORT=3000
    # JWT_SECRET=your_secret
    # OPENROUTER_API_KEY=your_key
    npm start
    ```

3.  **Frontend Setup**:
    ```bash
    cd frontend
    npm install
    npm run dev
    ```

## Features

- **Authentication**: Login and Register.
- **Dashboard**: View performance charts.
- **Tests**:
    - **Writing**: Write essays and get AI feedback (Band score, detailed breakdown, fixes).
    - **Reading**: Answer questions based on passages.
    - **Listening**: Listen to audio clips and answer questions.
    - **Speaking**: Record your voice (simulated) and get feedback.
- **Layout**: Split screen for test taking (Question/Input left, Score/Feedback right).

## Note

- The backend uses a local SQLite database (`backend/database.sqlite`).
- If no OpenRouter API key is provided, the backend will return mock evaluation data for testing purposes.
