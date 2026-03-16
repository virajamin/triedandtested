# NAPLAN Year 7 Maths Practice Exam - PRD

## Original Problem Statement
Build a NAPLAN-style maths exam app for Year 7 where without logging in users can take a real-type exam. Multiple choice, AI-generated questions, instant feedback after every question, 50 questions, detailed score and performance breakdown.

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

## What's Been Implemented (March 2026)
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

## Prioritized Backlog
- P1: Timer option (per question or full exam)
- P1: Save exam history in localStorage for returning users
- P2: Difficulty levels (easy/medium/hard)
- P2: Practice by specific topic
- P3: Leaderboard / sharing results
- P3: Print/export results as PDF
