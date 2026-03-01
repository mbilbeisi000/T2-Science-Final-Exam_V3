# Science Final Exam

An interactive science exam built with React, Vite, and Tailwind CSS. The app features multiple question types including multiple choice, matching, and multi-select formats. It includes integrated touch support allowing "tap-to-select" and "tap-to-place" for interactive modules on tablets and mobile devices. A special feature verifies user learning by requiring them to read explanations out loud via speech recognition.

## Features

- **Interactive Question Types**: Matching, multiselect, typing, and standard multiple choice!
- **Touch-Friendly**: Fully supports touch screens (tablets, interactive whiteboards, phones) with tap-to-select functionality.
- **Voice-Activated Feedback**: Students must read the explanation out loud using the web speech API before proceeding to the next question.
- **Progress Tracking**: Streaks and scores are updated dynamically with rewarding animations (canvas-confetti) and sound effects.

## Tech Stack

- React 19
- Vite
- Tailwind CSS
- canvas-confetti
- Motion (Framer Motion)

## Running Locally

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the development server:
   ```bash
   npm run dev
   ```

3. Open the browser at `http://localhost:3000`
