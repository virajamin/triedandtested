from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
import json
import random
import re
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
import uuid
from datetime import datetime, timezone
from emergentintegrations.llm.chat import LlmChat, UserMessage
from question_bank import NAPLAN_QUESTION_BANK

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Gemini config
EMERGENT_LLM_KEY = os.environ.get('EMERGENT_LLM_KEY')

app = FastAPI()
api_router = APIRouter(prefix="/api")

# Topic distribution for 50 questions
TOPIC_DISTRIBUTION = {
    "Number & Algebra": {
        "count": 20,
        "subtopics": [
            "Integers and order of operations",
            "Fractions (addition, subtraction, multiplication, division)",
            "Decimals and place value",
            "Percentages (calculating, converting)",
            "Ratios and proportions",
            "Algebraic expressions (simplifying, expanding)",
            "Linear equations (solving for unknowns)",
            "Number patterns and sequences",
            "Factors and multiples (HCF, LCM)",
            "Indices and powers"
        ]
    },
    "Measurement & Geometry": {
        "count": 15,
        "subtopics": [
            "Area of rectangles, triangles, parallelograms",
            "Perimeter of composite shapes",
            "Volume of prisms",
            "Angles (complementary, supplementary, vertically opposite)",
            "Properties of 2D shapes (triangles, quadrilaterals)",
            "3D objects and their nets",
            "Transformations (reflection, rotation, translation)",
            "Coordinate geometry (plotting, distance)"
        ]
    },
    "Statistics & Probability": {
        "count": 15,
        "subtopics": [
            "Mean, median, mode and range",
            "Interpreting bar charts and line graphs",
            "Reading and creating dot plots and stem-and-leaf plots",
            "Probability of simple events",
            "Probability experiments and sample spaces",
            "Interpreting pie charts and tables",
            "Comparing data sets"
        ]
    }
}

# Pydantic Models
class ExamSession(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())
    total_questions: int = 50
    current_question: int = 0
    correct_count: int = 0
    answers: list = Field(default_factory=list)
    question_plan: list = Field(default_factory=list)
    status: str = "in_progress"
    exam_type: str = "full"
    topic_filter: Optional[str] = None
    difficulty: str = "medium"
    year_filter: Optional[int] = None

class QuestionResponse(BaseModel):
    session_id: str
    question_number: int
    total_questions: int
    topic: str
    subtopic: str
    question_text: str
    options: List[str]
    correct_count: int

class PracticeStartRequest(BaseModel):
    topic: str
    num_questions: int = 100
    difficulty: str = "medium"
    year: Optional[int] = None

class AnswerRequest(BaseModel):
    selected_option: int
    time_expired: bool = False

class AnswerResponse(BaseModel):
    is_correct: bool
    correct_answer: int
    correct_option_text: str
    explanation: str
    question_text: str
    selected_option: int
    topic: str
    subtopic: str
    score_so_far: int
    questions_answered: int
    total_questions: int
    has_next: bool
    time_expired: bool = False

class TopicBreakdown(BaseModel):
    topic: str
    total: int
    correct: int
    percentage: float
    subtopic_details: list

class ResultsResponse(BaseModel):
    session_id: str
    total_questions: int
    correct_count: int
    percentage: float
    grade: str
    topic_breakdown: List[TopicBreakdown]
    strengths: List[str]
    weaknesses: List[str]
    answers: list


def build_question_plan():
    """Create a randomized plan of which topic/subtopic each question will cover."""
    plan = []
    for topic, config in TOPIC_DISTRIBUTION.items():
        subtopics = config["subtopics"]
        for i in range(config["count"]):
            subtopic = subtopics[i % len(subtopics)]
            plan.append({"topic": topic, "subtopic": subtopic})
    random.shuffle(plan)
    return plan


def build_practice_plan(topic: str, num_questions: int):
    """Create a practice plan for a specific topic."""
    if topic not in TOPIC_DISTRIBUTION:
        raise ValueError(f"Unknown topic: {topic}")
    config = TOPIC_DISTRIBUTION[topic]
    subtopics = config["subtopics"]
    plan = []
    for i in range(num_questions):
        subtopic = subtopics[i % len(subtopics)]
        plan.append({"topic": topic, "subtopic": subtopic})
    random.shuffle(plan)
    return plan


async def generate_question(topic: str, subtopic: str, previous_questions: list = None, difficulty: str = "medium"):
    """Generate a question using Gemini 3 Flash."""
    chat = LlmChat(
        api_key=EMERGENT_LLM_KEY,
        session_id=str(uuid.uuid4()),
        system_message="You are a NAPLAN maths exam question generator for Australian Year 7 students (ages 12-13). Generate realistic, curriculum-aligned multiple choice questions."
    ).with_model("gemini", "gemini-3-flash-preview")

    avoid_text = ""
    if previous_questions and len(previous_questions) > 0:
        recent = previous_questions[-3:]
        avoid_text = "\n\nAvoid repeating these recent questions:\n" + "\n".join([f"- {q}" for q in recent])

    difficulty_guide = {
        "medium": "Medium difficulty: Standard Year 7 curriculum level. Straightforward questions requiring 1-2 steps to solve.",
        "hard": "Hard difficulty: Challenging questions at the upper end of Year 7 ability. Require multi-step reasoning, combining concepts, or applying knowledge in unfamiliar contexts. Include more complex numbers, word problems with extra information, or problems that test deeper understanding."
    }
    diff_text = difficulty_guide.get(difficulty, difficulty_guide["medium"])

    prompt = f"""Generate a NAPLAN-style multiple choice maths question for Year 7 students.

Topic: {topic}
Subtopic: {subtopic}
Difficulty: {diff_text}
{avoid_text}

Requirements:
- The question must be age-appropriate for 12-13 year old Australian students
- Provide exactly 4 options (A, B, C, D)
- Only ONE option should be correct
- Include a clear, concise explanation of the correct answer
- Make the wrong options plausible (common mistakes students make)
- Use Australian spelling and terminology

Return ONLY valid JSON in this exact format, no markdown:
{{"question": "What is 3/4 + 1/2?", "options": ["1 1/4", "1", "5/4", "3/8"], "correct_answer": 0, "explanation": "To add 3/4 + 1/2, convert to common denominator: 3/4 + 2/4 = 5/4 = 1 1/4"}}"""

    try:
        response = await chat.send_message(UserMessage(text=prompt))
        # Clean up response - remove markdown code fences if present
        cleaned = response.strip()
        if cleaned.startswith("```"):
            cleaned = cleaned.split("\n", 1)[1] if "\n" in cleaned else cleaned[3:]
        if cleaned.endswith("```"):
            cleaned = cleaned[:-3]
        cleaned = cleaned.strip()
        if cleaned.startswith("json"):
            cleaned = cleaned[4:].strip()

        # Fix common JSON escape issues
        # Replace problematic backslashes that aren't valid JSON escapes
        cleaned = re.sub(r'\\(?!["\\/bfnrtu])', r'\\\\', cleaned)

        data = json.loads(cleaned)
        correct_idx = int(data["correct_answer"])
        if correct_idx < 0 or correct_idx >= len(data["options"][:4]):
            correct_idx = 0
        return {
            "question": data["question"],
            "options": data["options"][:4],
            "correct_answer": correct_idx,
            "explanation": data["explanation"]
        }
    except Exception as e:
        logger.error(f"Error generating question: {e}")
        logger.error(f"Raw response: {response if 'response' in dir() else 'N/A'}")
        # Fallback question
        return generate_fallback_question(topic, subtopic)


def generate_fallback_question(topic: str, subtopic: str):
    """Generate a hardcoded fallback question if AI fails."""
    fallbacks = {
        "Number & Algebra": {
            "question": "What is 25% of 80?",
            "options": ["15", "20", "25", "40"],
            "correct_answer": 1,
            "explanation": "25% of 80 = 25/100 x 80 = 0.25 x 80 = 20"
        },
        "Measurement & Geometry": {
            "question": "What is the area of a rectangle with length 8 cm and width 5 cm?",
            "options": ["13 cm²", "26 cm²", "40 cm²", "45 cm²"],
            "correct_answer": 2,
            "explanation": "Area of rectangle = length x width = 8 x 5 = 40 cm²"
        },
        "Statistics & Probability": {
            "question": "What is the median of: 3, 7, 1, 9, 5?",
            "options": ["3", "5", "7", "9"],
            "correct_answer": 1,
            "explanation": "Arrange in order: 1, 3, 5, 7, 9. The median (middle value) is 5."
        }
    }
    return fallbacks.get(topic, fallbacks["Number & Algebra"])


async def get_question_from_bank(topic: str, subtopic: str, used_questions: list = None, year: int = None):
    """Get a random question from the NAPLAN question bank stored in MongoDB."""
    query = {"topic": topic}
    if year:
        query["year"] = year

    # Try exact subtopic match first, fall back to topic-only
    if subtopic:
        exact_query = {**query, "subtopic": subtopic}
        count = await db.question_bank.count_documents(exact_query)
        if count > 0:
            query = exact_query

    # Exclude already-used questions
    if used_questions and len(used_questions) > 0:
        query["question"] = {"$nin": used_questions}

    # Get count and pick random
    count = await db.question_bank.count_documents(query)
    if count == 0:
        # If all questions used for this subtopic, broaden to topic
        query = {"topic": topic}
        if year:
            query["year"] = year
        if used_questions:
            query["question"] = {"$nin": used_questions}
        count = await db.question_bank.count_documents(query)
        if count == 0:
            # All questions for this year exhausted, try without year filter
            query = {"topic": topic}
            if used_questions:
                query["question"] = {"$nin": used_questions}
            count = await db.question_bank.count_documents(query)
        if count == 0:
            # All questions exhausted, reset exclusions
            query = {"topic": topic}
            count = await db.question_bank.count_documents(query)

    if count == 0:
        return None

    skip = random.randint(0, count - 1)
    cursor = db.question_bank.find(query, {"_id": 0}).skip(skip).limit(1)
    doc = await cursor.to_list(length=1)
    if not doc:
        return None

    q = doc[0]
    return {
        "question": q["question"],
        "options": q["options"],
        "correct_answer": q["correct_answer"],
        "explanation": q["explanation"]
    }


@api_router.get("/")
async def root():
    return {"message": "NAPLAN Year 7 Maths Exam API"}


@api_router.get("/topics")
async def get_topics():
    """Return available topics and their question counts."""
    topics = []
    for topic, config in TOPIC_DISTRIBUTION.items():
        topics.append({
            "name": topic,
            "count": config["count"],
            "subtopics": config["subtopics"]
        })
    return {"topics": topics, "total_questions": 50}


@api_router.post("/exam/start")
async def start_exam():
    """Start a new exam session and return the first question."""
    question_plan = build_question_plan()
    session = ExamSession(question_plan=question_plan)
    session_dict = session.model_dump()

    await db.exam_sessions.insert_one(session_dict)

    # Generate first question
    first_plan = question_plan[0]
    question_data = await generate_question(first_plan["topic"], first_plan["subtopic"])

    # Store current question data in session
    await db.exam_sessions.update_one(
        {"id": session.id},
        {"$set": {
            "current_question": 1,
            "current_question_data": question_data,
            "current_topic": first_plan["topic"],
            "current_subtopic": first_plan["subtopic"]
        }}
    )

    return QuestionResponse(
        session_id=session.id,
        question_number=1,
        total_questions=50,
        topic=first_plan["topic"],
        subtopic=first_plan["subtopic"],
        question_text=question_data["question"],
        options=question_data["options"],
        correct_count=0
    )


@api_router.post("/exam/{session_id}/answer")
async def submit_answer(session_id: str, answer: AnswerRequest):
    """Submit an answer and get feedback + next question if available."""
    session = await db.exam_sessions.find_one({"id": session_id}, {"_id": 0})
    if not session:
        raise HTTPException(status_code=404, detail="Session not found")

    if session["status"] != "in_progress":
        raise HTTPException(status_code=400, detail="Exam already completed")

    current_q = session["current_question"]
    question_data = session.get("current_question_data", {})
    correct_answer = question_data.get("correct_answer", 0)
    is_correct = (not answer.time_expired) and (answer.selected_option == correct_answer)

    new_correct = session["correct_count"] + (1 if is_correct else 0)

    # Record this answer
    answer_record = {
        "question_number": current_q,
        "topic": session.get("current_topic", ""),
        "subtopic": session.get("current_subtopic", ""),
        "question_text": question_data.get("question", ""),
        "options": question_data.get("options", []),
        "selected_option": answer.selected_option,
        "correct_answer": correct_answer,
        "is_correct": is_correct,
        "explanation": question_data.get("explanation", ""),
        "time_expired": answer.time_expired
    }

    has_next = current_q < session.get("total_questions", 50)

    update_data = {
        "correct_count": new_correct,
    }

    if not has_next:
        update_data["status"] = "completed"

    await db.exam_sessions.update_one(
        {"id": session_id},
        {
            "$set": update_data,
            "$push": {"answers": answer_record}
        }
    )

    # Generate next question if not done
    if has_next:
        next_plan = session["question_plan"][current_q]
        previous_questions = [a.get("question_text", "") for a in session.get("answers", [])]
        previous_questions.append(question_data.get("question", ""))

        difficulty = session.get("difficulty", "medium")
        if difficulty == "medium":
            # Use question bank for medium difficulty
            year_filter = session.get("year_filter")
            next_question_data = await get_question_from_bank(
                next_plan["topic"], next_plan["subtopic"], previous_questions, year=year_filter
            )
            if not next_question_data:
                # Fallback to AI if bank exhausted
                next_question_data = await generate_question(
                    next_plan["topic"], next_plan["subtopic"], previous_questions, difficulty="medium"
                )
        else:
            # Use AI for hard difficulty
            next_question_data = await generate_question(
                next_plan["topic"], next_plan["subtopic"], previous_questions, difficulty=difficulty
            )
        await db.exam_sessions.update_one(
            {"id": session_id},
            {"$set": {
                "current_question": current_q + 1,
                "current_question_data": next_question_data,
                "current_topic": next_plan["topic"],
                "current_subtopic": next_plan["subtopic"]
            }}
        )

    return AnswerResponse(
        is_correct=is_correct,
        correct_answer=correct_answer,
        correct_option_text=question_data.get("options", [""])[correct_answer] if question_data.get("options") else "",
        explanation=question_data.get("explanation", ""),
        question_text=question_data.get("question", ""),
        selected_option=answer.selected_option,
        topic=session.get("current_topic", ""),
        subtopic=session.get("current_subtopic", ""),
        score_so_far=new_correct,
        questions_answered=current_q,
        total_questions=session.get("total_questions", 50),
        has_next=has_next,
        time_expired=answer.time_expired
    )


@api_router.get("/exam/{session_id}/next")
async def get_next_question(session_id: str):
    """Get the current question for a session."""
    session = await db.exam_sessions.find_one({"id": session_id}, {"_id": 0})
    if not session:
        raise HTTPException(status_code=404, detail="Session not found")

    if session["status"] != "in_progress":
        raise HTTPException(status_code=400, detail="Exam already completed")

    question_data = session.get("current_question_data", {})
    return QuestionResponse(
        session_id=session_id,
        question_number=session["current_question"],
        total_questions=session.get("total_questions", 50),
        topic=session.get("current_topic", ""),
        subtopic=session.get("current_subtopic", ""),
        question_text=question_data.get("question", ""),
        options=question_data.get("options", []),
        correct_count=session["correct_count"]
    )


@api_router.get("/exam/{session_id}/results")
async def get_results(session_id: str):
    """Get detailed exam results with topic breakdown."""
    session = await db.exam_sessions.find_one({"id": session_id}, {"_id": 0})
    if not session:
        raise HTTPException(status_code=404, detail="Session not found")

    answers = session.get("answers", [])
    total = len(answers)
    correct = sum(1 for a in answers if a.get("is_correct"))
    percentage = round((correct / total * 100) if total > 0 else 0, 1)

    # Grade
    if percentage >= 90:
        grade = "Outstanding"
    elif percentage >= 75:
        grade = "Proficient"
    elif percentage >= 60:
        grade = "Developing"
    elif percentage >= 40:
        grade = "Needs Improvement"
    else:
        grade = "Below Standard"

    # Topic breakdown
    topic_data = {}
    for a in answers:
        topic = a.get("topic", "Unknown")
        subtopic = a.get("subtopic", "Unknown")
        if topic not in topic_data:
            topic_data[topic] = {"total": 0, "correct": 0, "subtopics": {}}
        topic_data[topic]["total"] += 1
        if a.get("is_correct"):
            topic_data[topic]["correct"] += 1
        if subtopic not in topic_data[topic]["subtopics"]:
            topic_data[topic]["subtopics"][subtopic] = {"total": 0, "correct": 0}
        topic_data[topic]["subtopics"][subtopic]["total"] += 1
        if a.get("is_correct"):
            topic_data[topic]["subtopics"][subtopic]["correct"] += 1

    breakdowns = []
    strengths = []
    weaknesses = []
    for topic, data in topic_data.items():
        pct = round((data["correct"] / data["total"] * 100) if data["total"] > 0 else 0, 1)
        subtopic_details = []
        for st, sd in data["subtopics"].items():
            st_pct = round((sd["correct"] / sd["total"] * 100) if sd["total"] > 0 else 0, 1)
            subtopic_details.append({"subtopic": st, "total": sd["total"], "correct": sd["correct"], "percentage": st_pct})
            if st_pct >= 75:
                strengths.append(st)
            elif st_pct < 50:
                weaknesses.append(st)
        breakdowns.append(TopicBreakdown(
            topic=topic, total=data["total"], correct=data["correct"],
            percentage=pct, subtopic_details=subtopic_details
        ))

    # Simplify answer records for response
    clean_answers = []
    for a in answers:
        clean_answers.append({
            "question_number": a.get("question_number"),
            "topic": a.get("topic"),
            "subtopic": a.get("subtopic"),
            "question_text": a.get("question_text"),
            "options": a.get("options"),
            "selected_option": a.get("selected_option"),
            "correct_answer": a.get("correct_answer"),
            "is_correct": a.get("is_correct"),
            "explanation": a.get("explanation")
        })

    return ResultsResponse(
        session_id=session_id,
        total_questions=total,
        correct_count=correct,
        percentage=percentage,
        grade=grade,
        topic_breakdown=breakdowns,
        strengths=strengths[:5],
        weaknesses=weaknesses[:5],
        answers=clean_answers
    )


@api_router.post("/exam/start-practice")
async def start_practice(req: PracticeStartRequest):
    """Start a topic-specific practice session."""
    if req.topic not in TOPIC_DISTRIBUTION:
        raise HTTPException(status_code=400, detail=f"Unknown topic: {req.topic}")
    if req.difficulty not in ("medium", "hard"):
        raise HTTPException(status_code=400, detail="Difficulty must be 'medium' or 'hard'")

    num_q = min(max(req.num_questions, 5), 100)
    question_plan = build_practice_plan(req.topic, num_q)
    session = ExamSession(
        question_plan=question_plan,
        total_questions=num_q,
        exam_type="practice",
        topic_filter=req.topic,
        difficulty=req.difficulty,
        year_filter=req.year
    )
    session_dict = session.model_dump()
    await db.exam_sessions.insert_one(session_dict)

    first_plan = question_plan[0]
    if req.difficulty == "medium":
        question_data = await get_question_from_bank(first_plan["topic"], first_plan["subtopic"], year=req.year)
        if not question_data:
            question_data = await generate_question(first_plan["topic"], first_plan["subtopic"], difficulty="medium")
    else:
        question_data = await generate_question(first_plan["topic"], first_plan["subtopic"], difficulty=req.difficulty)

    await db.exam_sessions.update_one(
        {"id": session.id},
        {"$set": {
            "current_question": 1,
            "current_question_data": question_data,
            "current_topic": first_plan["topic"],
            "current_subtopic": first_plan["subtopic"]
        }}
    )

    return QuestionResponse(
        session_id=session.id,
        question_number=1,
        total_questions=num_q,
        topic=first_plan["topic"],
        subtopic=first_plan["subtopic"],
        question_text=question_data["question"],
        options=question_data["options"],
        correct_count=0
    )


@api_router.get("/question-bank/stats")
async def question_bank_stats():
    """Get statistics about the question bank."""
    pipeline = [
        {"$group": {"_id": {"topic": "$topic", "year": "$year"}, "count": {"$sum": 1}}},
        {"$sort": {"_id.year": 1}}
    ]
    results = await db.question_bank.aggregate(pipeline).to_list(length=100)
    total = await db.question_bank.count_documents({})

    by_year = {}
    by_topic = {}
    for r in results:
        year = r["_id"]["year"]
        topic = r["_id"]["topic"]
        count = r["count"]
        by_year[year] = by_year.get(year, 0) + count
        by_topic[topic] = by_topic.get(topic, 0) + count

    return {
        "total_questions": total,
        "by_year": by_year,
        "by_topic": by_topic,
        "years_covered": sorted(by_year.keys())
    }


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("startup")
async def seed_question_bank():
    """Seed the question bank collection on startup if empty."""
    count = await db.question_bank.count_documents({})
    if count == 0:
        logger.info(f"Seeding question bank with {len(NAPLAN_QUESTION_BANK)} questions...")
        await db.question_bank.insert_many(
            [{**q, "difficulty": "medium"} for q in NAPLAN_QUESTION_BANK]
        )
        await db.question_bank.create_index([("topic", 1), ("subtopic", 1)])
        logger.info("Question bank seeded successfully.")
    else:
        logger.info(f"Question bank already has {count} questions.")


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
