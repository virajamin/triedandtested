# NAPLAN Year 7 Maths Practice Exam - PRD

## Original Problem Statement
Build a NAPLAN-style maths exam app for Year 7 where without logging in users can take a real-type exam. Multiple choice, AI-generated questions, instant feedback after every question, 50 questions, detailed score and performance breakdown. Add 1-minute timer per question, share results via email, and topic-specific practice mode.

## Architecture
- **Frontend**: React + Tailwind + Shadcn/UI + Framer Motion + Recharts
- **Backend**: FastAPI + MongoDB + emergentintegrations (Gemini 3 Flash)
- **Design**: Neo-Brutalist Lite (Space Grotesk + Outfit fonts)

## User Personas
- Year 7 students (12-13yo) in Australia preparing for NAPLAN
- Parents/tutors monitoring student progress

## Core Requirements
- No authentication required
- 50 AI-generated multiple choice questions per exam
- Topics: Number & Algebra (20), Measurement & Geometry (15), Statistics & Probability (15)
- Instant feedback with correct answer + explanation after each question
- Detailed results with charts and topic breakdown
- 60-second timer per question with auto-submit
- Share results via email
- Topic-specific practice mode (15 questions per topic)

## What's Been Implemented (March 2026)
### Phase 1 - MVP
- Landing page with topic overview and Start Exam button
- AI question generation via Gemini 3 Flash (with fallback)
- Exam flow: question display, option selection, instant feedback, next question
- Progress bar and score counter
- Results page with score ring, bar chart, pie chart, topic breakdown
- Subtopic-level performance details
- Strengths/weaknesses analysis
- Full answer review
- Retry exam functionality
- Mobile-responsive design

### Phase 2 - Feature Additions
- 60-second countdown timer per question with visual bar
- Auto-submit on time expiry with "Time's Up!" feedback
- Timer urgency indicators (color change at 20s and 10s)
- Share results via email (mailto with pre-filled subject/body)
- Copy results link to clipboard
- Topic-specific practice mode (15 questions per topic)
- Practice mode API endpoint (POST /api/exam/start-practice)
- Practice buttons on landing page for all 3 topics

## Prioritized Backlog
- P1: Save exam history in localStorage for returning users
- P2: Difficulty levels (easy/medium/hard)
- P2: Leaderboard / sharing results on social media
- P3: Print/export results as PDF
