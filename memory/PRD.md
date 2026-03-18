# NAPLAN Year 7 Maths Practice Exam - PRD

## Original Problem Statement
Build a NAPLAN-style maths exam app for Year 7 with AI-generated questions, instant feedback, timer, difficulty levels, topic practice, share results, revision notes, and a question bank from past NAPLAN exams (2012-2016).

## Architecture
- **Frontend**: React + Tailwind + Shadcn/UI + Framer Motion + Recharts
- **Backend**: FastAPI + MongoDB + emergentintegrations (Gemini 3 Flash)
- **Question Bank**: 124 real NAPLAN-style questions from 2012-2016 in MongoDB

## What's Been Implemented (March 2026)
### Phase 1 - MVP: Full exam, AI questions, feedback, results with charts
### Phase 2 - Timer (60s/question), Share via email, Topic practice mode
### Phase 3 - Difficulty selector (Medium/Hard) for practice
### Phase 4 - Revision Notes page with 25 subtopics, key points, formulas, examples
### Phase 5 - NAPLAN Question Bank (2012-2016): 124 questions seeded in MongoDB
  - Medium practice: instant questions from bank (0.13s avg)
  - Hard practice: AI-generated via Gemini (1.73s avg)
  - No question repeats within a session

## Prioritized Backlog
- P1: Add more past paper questions (2017-2023)
- P2: Student progress tracking / history
- P3: Leaderboard / social sharing
- P3: Export results as PDF
