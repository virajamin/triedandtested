import { useState, useEffect, useCallback, useRef } from "react";
import { useParams, useNavigate, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight, Check, X, Lightbulb, Trophy, Loader2, Clock, AlertTriangle } from "lucide-react";
import axios from "axios";
import { toast } from "sonner";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const OPTION_LETTERS = ["A", "B", "C", "D"];
const TIMER_SECONDS = 60;

const TOPIC_COLORS = {
  "Number & Algebra": { bg: "#eef2ff", text: "#4f46e5", border: "#4f46e5" },
  "Measurement & Geometry": { bg: "#ecfdf5", text: "#059669", border: "#059669" },
  "Statistics & Probability": { bg: "#fffbeb", text: "#d97706", border: "#d97706" },
};

export default function ExamPage() {
  const { sessionId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const [question, setQuestion] = useState(location.state?.question || null);
  const [selectedOption, setSelectedOption] = useState(null);
  const [feedback, setFeedback] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [loadingNext, setLoadingNext] = useState(false);
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(TIMER_SECONDS);
  const timerRef = useRef(null);
  const submittingRef = useRef(false);

  // Timer logic
  useEffect(() => {
    if (feedback || loadingNext || !question) {
      clearInterval(timerRef.current);
      return;
    }
    setTimeLeft(TIMER_SECONDS);
    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [question, feedback, loadingNext]);

  // Auto-submit on time expiry
  useEffect(() => {
    if (timeLeft === 0 && !feedback && !submittingRef.current && question) {
      handleTimeExpired();
    }
  }, [timeLeft]);

  const handleTimeExpired = async () => {
    if (submittingRef.current || feedback) return;
    submittingRef.current = true;
    setSubmitting(true);
    try {
      const res = await axios.post(`${API}/exam/${sessionId}/answer`, {
        selected_option: -1,
        time_expired: true,
      });
      setFeedback({ ...res.data, time_expired: true });
      setScore(res.data.score_so_far);
    } catch (err) {
      toast.error("Failed to submit - time expired");
    }
    setSubmitting(false);
    submittingRef.current = false;
  };

  useEffect(() => {
    if (!question) {
      loadCurrentQuestion();
    }
  }, []);

  const loadCurrentQuestion = async () => {
    setLoadingNext(true);
    try {
      const res = await axios.get(`${API}/exam/${sessionId}/next`);
      setQuestion(res.data);
      setScore(res.data.correct_count || 0);
    } catch (err) {
      toast.error("Failed to load question");
    }
    setLoadingNext(false);
  };

  const submitAnswer = async (optionIndex) => {
    if (submitting || feedback || submittingRef.current) return;
    submittingRef.current = true;
    setSelectedOption(optionIndex);
    setSubmitting(true);
    clearInterval(timerRef.current);

    try {
      const res = await axios.post(`${API}/exam/${sessionId}/answer`, {
        selected_option: optionIndex,
        time_expired: false,
      });
      setFeedback(res.data);
      setScore(res.data.score_so_far);
    } catch (err) {
      toast.error("Failed to submit answer");
      setSelectedOption(null);
    }
    setSubmitting(false);
    submittingRef.current = false;
  };

  const goToNext = async () => {
    if (!feedback) return;

    if (!feedback.has_next) {
      navigate(`/results/${sessionId}`);
      return;
    }

    setLoadingNext(true);
    setFeedback(null);
    setSelectedOption(null);

    try {
      const res = await axios.get(`${API}/exam/${sessionId}/next`);
      setQuestion(res.data);
      setScore(res.data.correct_count || 0);
    } catch (err) {
      toast.error("Failed to load next question");
    }
    setLoadingNext(false);
  };

  if (!question && !loadingNext) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="neo-card p-8 text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-[#4f46e5]" />
          <p className="font-bold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Loading exam...</p>
        </div>
      </div>
    );
  }

  const qNum = question?.question_number || 0;
  const total = question?.total_questions || 50;
  const progress = (qNum / total) * 100;
  const topicColors = TOPIC_COLORS[question?.topic] || TOPIC_COLORS["Number & Algebra"];

  const timerPercent = (timeLeft / TIMER_SECONDS) * 100;
  const timerColor = timeLeft <= 10 ? "#ef4444" : timeLeft <= 20 ? "#d97706" : "#4f46e5";
  const timerUrgent = timeLeft <= 10;

  const getOptionClass = (index) => {
    if (!feedback) {
      if (selectedOption === index) return "option-card option-selected";
      return "option-card";
    }
    const isCorrectOption = index === feedback.correct_answer;
    const isSelectedOption = index === feedback.selected_option;

    if (isCorrectOption) return "option-card option-correct option-disabled";
    if (isSelectedOption && !feedback.is_correct && !feedback.time_expired) return "option-card option-incorrect option-disabled";
    return "option-card option-disabled";
  };

  return (
    <div className="min-h-screen pb-8">
      {/* Header Bar */}
      <div className="bg-white border-b-2 border-black sticky top-0 z-50">
        <div className="max-w-4xl mx-auto px-4 py-3">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <span
                className="text-sm font-bold uppercase tracking-widest"
                style={{ fontFamily: "'Space Grotesk', sans-serif", color: topicColors.text }}
                data-testid="current-topic"
              >
                {question?.topic}
              </span>
            </div>
            <div className="flex items-center gap-4">
              {/* Timer */}
              {!feedback && !loadingNext && (
                <div
                  className={`flex items-center gap-1.5 px-3 py-1 rounded-full border-2 border-black font-bold text-sm ${timerUrgent ? "animate-pulse" : ""}`}
                  style={{
                    backgroundColor: timerUrgent ? "#fee2e2" : timeLeft <= 20 ? "#fffbeb" : "#eef2ff",
                    color: timerColor,
                    fontFamily: "'Space Grotesk', sans-serif",
                  }}
                  data-testid="timer-display"
                >
                  <Clock className="w-4 h-4" />
                  {Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, "0")}
                </div>
              )}
              <div className="flex items-center gap-2" data-testid="score-display">
                <Trophy className="w-4 h-4 text-[#fbbf24]" />
                <span className="font-bold text-sm" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  {score}/{qNum > 0 ? (feedback ? qNum : qNum - 1) : 0}
                </span>
              </div>
              <div className="neo-badge text-xs" data-testid="question-counter">
                Q{qNum} / {total}
              </div>
            </div>
          </div>

          {/* Progress + Timer Bar */}
          <div className="flex gap-2 items-center">
            <div className="neo-progress-bar flex-1" data-testid="progress-bar">
              <div className="neo-progress-fill" style={{ width: `${progress}%` }} />
            </div>
            {!feedback && !loadingNext && (
              <div className="w-20 h-3 rounded-full border-2 border-black overflow-hidden bg-gray-200" data-testid="timer-bar">
                <div
                  className="h-full rounded-full transition-all duration-1000"
                  style={{ width: `${timerPercent}%`, backgroundColor: timerColor }}
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Question Area */}
      <div className="max-w-4xl mx-auto px-4 pt-8">
        <AnimatePresence mode="wait">
          {loadingNext ? (
            <motion.div
              key="loading"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex flex-col items-center justify-center py-20"
            >
              <div className="neo-card p-8 text-center">
                <Loader2 className="w-10 h-10 animate-spin mx-auto mb-4 text-[#4f46e5]" />
                <p className="font-bold text-lg" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  Generating question...
                </p>
                <p className="text-sm text-gray-500 mt-1">AI is crafting your next challenge</p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key={qNum}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.3 }}
            >
              {/* Subtopic Badge */}
              <div className="mb-6">
                <span
                  className="inline-flex items-center rounded-full px-3 py-1 text-xs font-bold border-2"
                  style={{
                    backgroundColor: topicColors.bg,
                    borderColor: topicColors.border,
                    color: topicColors.text,
                  }}
                  data-testid="current-subtopic"
                >
                  {question?.subtopic}
                </span>
              </div>

              {/* Question Text */}
              <div className="neo-card p-6 md:p-8 mb-8" data-testid="question-card">
                <h2
                  className="text-xl md:text-2xl font-bold leading-relaxed"
                  style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                  data-testid="question-text"
                >
                  {question?.question_text}
                </h2>
              </div>

              {/* Options */}
              <div className="space-y-3 mb-8" data-testid="options-container">
                {question?.options?.map((option, i) => (
                  <motion.button
                    key={i}
                    data-testid={`option-${i}`}
                    className={getOptionClass(i)}
                    onClick={() => submitAnswer(i)}
                    disabled={!!feedback || submitting}
                    whileTap={!feedback ? { scale: 0.98 } : {}}
                  >
                    <div
                      className="option-letter"
                      style={
                        feedback && i === feedback.correct_answer
                          ? { backgroundColor: "#d1fae5", borderColor: "#10b981" }
                          : feedback && i === feedback.selected_option && !feedback.is_correct && !feedback.time_expired
                          ? { backgroundColor: "#fee2e2", borderColor: "#ef4444" }
                          : selectedOption === i && !feedback
                          ? { backgroundColor: "#eef2ff", borderColor: "#4f46e5" }
                          : {}
                      }
                    >
                      {feedback && i === feedback.correct_answer ? (
                        <Check className="w-5 h-5 text-[#10b981]" />
                      ) : feedback && i === feedback.selected_option && !feedback.is_correct && !feedback.time_expired ? (
                        <X className="w-5 h-5 text-[#ef4444]" />
                      ) : (
                        OPTION_LETTERS[i]
                      )}
                    </div>
                    <span className="flex-1 text-base">{option}</span>
                  </motion.button>
                ))}
              </div>

              {/* Submitting indicator */}
              {submitting && (
                <div className="text-center py-4">
                  <Loader2 className="w-6 h-6 animate-spin mx-auto text-[#4f46e5]" />
                </div>
              )}

              {/* Feedback */}
              <AnimatePresence>
                {feedback && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                    data-testid="feedback-card"
                  >
                    <div
                      className="neo-card p-6 mb-6"
                      style={{
                        borderColor: feedback.time_expired ? "#d97706" : feedback.is_correct ? "#10b981" : "#ef4444",
                        boxShadow: feedback.time_expired
                          ? "4px 4px 0px 0px rgba(217,119,6,0.5)"
                          : feedback.is_correct
                          ? "4px 4px 0px 0px rgba(16,185,129,0.5)"
                          : "4px 4px 0px 0px rgba(239,68,68,0.5)",
                      }}
                    >
                      <div className="flex items-start gap-3 mb-3">
                        <div
                          className="w-10 h-10 rounded-full border-2 border-black flex items-center justify-center flex-shrink-0"
                          style={{
                            backgroundColor: feedback.time_expired ? "#fffbeb" : feedback.is_correct ? "#d1fae5" : "#fee2e2",
                          }}
                        >
                          {feedback.time_expired ? (
                            <AlertTriangle className="w-5 h-5 text-[#d97706]" />
                          ) : feedback.is_correct ? (
                            <Check className="w-5 h-5 text-[#10b981]" />
                          ) : (
                            <X className="w-5 h-5 text-[#ef4444]" />
                          )}
                        </div>
                        <div>
                          <h3
                            className="font-bold text-lg"
                            style={{
                              fontFamily: "'Space Grotesk', sans-serif",
                              color: feedback.time_expired ? "#d97706" : feedback.is_correct ? "#059669" : "#dc2626",
                            }}
                            data-testid="feedback-result"
                          >
                            {feedback.time_expired ? "Time's Up!" : feedback.is_correct ? "Correct!" : "Not quite right"}
                          </h3>
                          <p className="text-sm text-gray-600 mt-1" data-testid="correct-answer-text">
                            {feedback.time_expired
                              ? <>You ran out of time. The correct answer was: <strong>{feedback.correct_option_text}</strong></>
                              : !feedback.is_correct
                              ? <>The correct answer was: <strong>{feedback.correct_option_text}</strong></>
                              : null}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-start gap-2 mt-4 p-4 rounded-lg bg-gray-50 border-2 border-gray-200">
                        <Lightbulb className="w-5 h-5 text-[#d97706] flex-shrink-0 mt-0.5" />
                        <p className="text-sm leading-relaxed" data-testid="feedback-explanation">
                          {feedback.explanation}
                        </p>
                      </div>
                    </div>

                    {/* Next / Results Button */}
                    <div className="text-center pb-8">
                      <motion.button
                        data-testid="next-question-btn"
                        onClick={goToNext}
                        className="neo-btn-primary text-base px-8 py-3 inline-flex items-center gap-2"
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                      >
                        {feedback.has_next ? (
                          <>
                            Next Question
                            <ChevronRight className="w-5 h-5" />
                          </>
                        ) : (
                          <>
                            View Results
                            <Trophy className="w-5 h-5" />
                          </>
                        )}
                      </motion.button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
