import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, Brain, BarChart3, Target, ArrowRight, Sparkles, Calculator, Ruler, PieChart, Clock, Play, Loader2, Flame, Zap, X, Calendar, ChevronRight } from "lucide-react";
import axios from "axios";
import { toast } from "sonner";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const TOPICS = [
  {
    name: "Number & Algebra",
    icon: Calculator,
    count: 20,
    color: "#4f46e5",
    bgColor: "#eef2ff",
    description: "Integers, fractions, decimals, percentages, ratios, algebraic expressions, equations & patterns",
    image: "https://images.unsplash.com/photo-1688012578253-6250872eeb2d?crop=entropy&cs=srgb&fm=jpg&q=85&w=400"
  },
  {
    name: "Measurement & Geometry",
    icon: Ruler,
    count: 15,
    color: "#059669",
    bgColor: "#ecfdf5",
    description: "Area, perimeter, volume, angles, shapes, transformations & coordinate geometry",
    image: "https://images.unsplash.com/photo-1757737488977-fd42bc94659e?crop=entropy&cs=srgb&fm=jpg&q=85&w=400"
  },
  {
    name: "Statistics & Probability",
    icon: PieChart,
    count: 15,
    color: "#d97706",
    bgColor: "#fffbeb",
    description: "Mean, median, mode, data interpretation, graphs, charts & probability",
    image: "https://images.unsplash.com/photo-1651611243377-2c15b94ad613?crop=entropy&cs=srgb&fm=jpg&q=85&w=400"
  }
];

export default function LandingPage() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [practiceLoading, setPracticeLoading] = useState(null);
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [selectedYear, setSelectedYear] = useState(null);
  const [modalStep, setModalStep] = useState("difficulty"); // "difficulty" | "year"

  const startExam = async () => {
    setLoading(true);
    try {
      const res = await axios.post(`${API}/exam/start`);
      navigate(`/exam/${res.data.session_id}`, { state: { question: res.data } });
    } catch (err) {
      toast.error("Failed to start exam. Please try again.");
      setLoading(false);
    }
  };

  const openDifficultyPicker = (topicName) => {
    setSelectedTopic(topicName);
    setSelectedYear(null);
    setModalStep("difficulty");
  };

  const selectDifficulty = (difficulty) => {
    if (difficulty === "medium") {
      setModalStep("year");
    } else {
      startPractice("hard", null);
    }
  };

  const startPractice = async (difficulty, year) => {
    if (!selectedTopic) return;
    const topicName = selectedTopic;
    setSelectedTopic(null);
    setModalStep("difficulty");
    setPracticeLoading(topicName);
    try {
      const payload = {
        topic: topicName,
        num_questions: 100,
        difficulty,
      };
      if (year) payload.year = year;
      const res = await axios.post(`${API}/exam/start-practice`, payload);
      navigate(`/exam/${res.data.session_id}`, { state: { question: res.data } });
    } catch (err) {
      toast.error("Failed to start practice. Please try again.");
      setPracticeLoading(null);
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-8 md:pt-20 md:pb-12">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <div className="inline-flex items-center neo-badge mb-6" data-testid="year-badge">
              <Sparkles className="w-4 h-4 mr-2" />
              Year 7 Mathematics
            </div>

            <h1
              className="text-5xl md:text-7xl font-bold tracking-tight mb-6"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              data-testid="hero-title"
            >
              NAPLAN Maths
              <br />
              <span className="text-[#4f46e5]">Practice Exam</span>
            </h1>

            <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed" data-testid="hero-description">
              50 real-style multiple choice questions covering all Year 7 topics.
              Get instant feedback after every question and a detailed performance breakdown.
            </p>

            <motion.button
              data-testid="start-exam-btn"
              onClick={startExam}
              disabled={loading}
              className="neo-btn-primary text-lg px-10 py-4 inline-flex items-center gap-3"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {loading ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Generating Questions...
                </>
              ) : (
                <>
                  Start Exam
                  <ArrowRight className="w-5 h-5" />
                </>
              )}
            </motion.button>
          </motion.div>
        </div>
      </div>

      {/* Features Row */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4" data-testid="features-grid">
          {[
            { icon: BookOpen, label: "50 Questions", sub: "AI-generated" },
            { icon: Clock, label: "60s Timer", sub: "Per question" },
            { icon: Brain, label: "Instant Feedback", sub: "After every answer" },
            { icon: BarChart3, label: "Detailed Report", sub: "Topic breakdown" },
          ].map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + i * 0.1 }}
              className="neo-card p-5 flex items-center gap-4"
            >
              <div
                className="w-12 h-12 rounded-lg border-2 border-black flex items-center justify-center"
                style={{ backgroundColor: ["#eef2ff", "#fef2f2", "#ecfdf5", "#fffbeb"][i] }}
              >
                <f.icon className="w-6 h-6" style={{ color: ["#4f46e5", "#ef4444", "#059669", "#d97706"][i] }} />
              </div>
              <div>
                <p className="font-bold text-base" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{f.label}</p>
                <p className="text-sm text-gray-500">{f.sub}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Topics Section */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="text-2xl md:text-3xl font-bold mb-8 text-center"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
          data-testid="topics-heading"
        >
          What You'll Be Tested On
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6" data-testid="topics-grid">
          {TOPICS.map((topic, i) => (
            <motion.div
              key={topic.name}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + i * 0.15 }}
              className="neo-card neo-card-hover overflow-hidden"
              data-testid={`topic-card-${i}`}
            >
              <div className="h-36 overflow-hidden border-b-2 border-black relative">
                <img
                  src={topic.image}
                  alt={topic.name}
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 right-3 neo-badge text-xs">
                  {topic.count} Qs
                </div>
              </div>
              <div className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <topic.icon className="w-5 h-5" style={{ color: topic.color }} />
                  <h3 className="font-bold text-lg" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    {topic.name}
                  </h3>
                </div>
                <p className="text-sm text-gray-600 leading-relaxed mb-4">{topic.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Practice Mode Section */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-20">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
        >
          <div className="text-center mb-8">
            <div className="inline-flex items-center neo-badge mb-4">
              <Target className="w-4 h-4 mr-2" />
              Topic Practice
            </div>
            <h2
              className="text-2xl md:text-3xl font-bold"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              data-testid="practice-heading"
            >
              Practice by Topic
            </h2>
            <p className="text-gray-600 mt-2 text-base md:text-lg">
              Focus on a specific area with 100 targeted questions per topic
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4" data-testid="practice-grid">
            {TOPICS.map((topic, i) => (
              <motion.button
                key={topic.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + i * 0.1 }}
                onClick={() => openDifficultyPicker(topic.name)}
                disabled={practiceLoading !== null}
                className="neo-card neo-card-hover p-6 text-left flex items-center gap-4 w-full"
                data-testid={`practice-btn-${i}`}
                whileTap={{ scale: 0.98 }}
              >
                <div
                  className="w-14 h-14 rounded-xl border-2 border-black flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: topic.bgColor }}
                >
                  <topic.icon className="w-7 h-7" style={{ color: topic.color }} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-base" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                    {topic.name}
                  </p>
                  <p className="text-xs text-gray-500">100 practice questions</p>
                </div>
                <div className="flex-shrink-0">
                  {practiceLoading === topic.name ? (
                    <Loader2 className="w-5 h-5 animate-spin" style={{ color: topic.color }} />
                  ) : (
                    <Play className="w-5 h-5" style={{ color: topic.color }} />
                  )}
                </div>
              </motion.button>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Revision Notes Banner */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="neo-card neo-card-hover p-8 flex flex-col md:flex-row items-center gap-6 cursor-pointer"
          onClick={() => navigate("/notes")}
          data-testid="revision-notes-banner"
        >
          <div
            className="w-16 h-16 rounded-xl border-2 border-black flex items-center justify-center flex-shrink-0"
            style={{ backgroundColor: "#fef2f2" }}
          >
            <BookOpen className="w-8 h-8 text-[#ef4444]" />
          </div>
          <div className="flex-1 text-center md:text-left">
            <h3
              className="font-bold text-xl mb-1"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            >
              Revision Notes
            </h3>
            <p className="text-sm text-gray-600">
              Need to revise before your exam? Browse complete notes with key points, formulas, and worked examples for every Year 7 maths topic.
            </p>
          </div>
          <button
            className="neo-btn-primary text-sm px-6 py-3 inline-flex items-center gap-2 flex-shrink-0"
            onClick={(e) => { e.stopPropagation(); navigate("/notes"); }}
            data-testid="revision-notes-btn"
          >
            <BookOpen className="w-4 h-4" />
            View Notes
          </button>
        </motion.div>
      </div>

      {/* Difficulty & Year Picker Modal */}
      <AnimatePresence>
        {selectedTopic && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm px-4"
            onClick={() => setSelectedTopic(null)}
            data-testid="difficulty-modal-overlay"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="neo-card p-8 max-w-md w-full relative"
              onClick={(e) => e.stopPropagation()}
              data-testid="difficulty-modal"
            >
              <button
                onClick={() => setSelectedTopic(null)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full border-2 border-black flex items-center justify-center hover:bg-gray-100 transition-colors"
                data-testid="difficulty-modal-close"
              >
                <X className="w-4 h-4" />
              </button>

              <AnimatePresence mode="wait">
                {modalStep === "difficulty" ? (
                  <motion.div
                    key="difficulty"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                  >
                    <h3
                      className="text-xl font-bold mb-1"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      Choose Difficulty
                    </h3>
                    <p className="text-sm text-gray-500 mb-6">
                      {selectedTopic} — 100 questions
                    </p>

                    <div className="space-y-3">
                      <button
                        onClick={() => selectDifficulty("medium")}
                        className="w-full neo-card neo-card-hover p-5 flex items-center gap-4 text-left"
                        data-testid="difficulty-medium-btn"
                      >
                        <div className="w-12 h-12 rounded-xl border-2 border-black flex items-center justify-center bg-[#eef2ff] flex-shrink-0">
                          <Zap className="w-6 h-6 text-[#4f46e5]" />
                        </div>
                        <div className="flex-1">
                          <p className="font-bold text-base" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                            Medium
                          </p>
                          <p className="text-xs text-gray-500">Real NAPLAN past paper questions (2012-2016)</p>
                        </div>
                        <ChevronRight className="w-5 h-5 text-gray-400 flex-shrink-0" />
                      </button>

                      <button
                        onClick={() => selectDifficulty("hard")}
                        className="w-full neo-card neo-card-hover p-5 flex items-center gap-4 text-left"
                        data-testid="difficulty-hard-btn"
                      >
                        <div className="w-12 h-12 rounded-xl border-2 border-black flex items-center justify-center bg-[#fef2f2] flex-shrink-0">
                          <Flame className="w-6 h-6 text-[#ef4444]" />
                        </div>
                        <div className="flex-1">
                          <p className="font-bold text-base" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                            Hard
                          </p>
                          <p className="text-xs text-gray-500">AI-generated multi-step reasoning problems</p>
                        </div>
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="year"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                  >
                    <button
                      onClick={() => setModalStep("difficulty")}
                      className="text-sm text-[#4f46e5] font-bold mb-3 flex items-center gap-1 hover:underline"
                      data-testid="back-to-difficulty"
                    >
                      <ChevronRight className="w-4 h-4 rotate-180" />
                      Back
                    </button>
                    <h3
                      className="text-xl font-bold mb-1"
                      style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      Select Exam Year
                    </h3>
                    <p className="text-sm text-gray-500 mb-5">
                      {selectedTopic} — Medium difficulty
                    </p>

                    <div className="space-y-2 mb-4">
                      <button
                        onClick={() => startPractice("medium", null)}
                        className={`w-full p-4 rounded-xl border-2 border-black flex items-center gap-3 text-left transition-all hover:bg-gray-50 ${
                          !selectedYear ? "shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] bg-[#eef2ff]" : ""
                        }`}
                        data-testid="year-all-btn"
                      >
                        <div className="w-10 h-10 rounded-lg border-2 border-black flex items-center justify-center bg-[#fde68a] flex-shrink-0">
                          <Sparkles className="w-5 h-5 text-black" />
                        </div>
                        <div>
                          <p className="font-bold text-sm" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                            All Years (2012-2016)
                          </p>
                          <p className="text-xs text-gray-500">Mix of questions from all past papers</p>
                        </div>
                      </button>

                      {[2012, 2013, 2014, 2015, 2016].map((yr) => (
                        <button
                          key={yr}
                          onClick={() => startPractice("medium", yr)}
                          className="w-full p-4 rounded-xl border-2 border-black flex items-center gap-3 text-left transition-all hover:bg-gray-50"
                          data-testid={`year-${yr}-btn`}
                        >
                          <div className="w-10 h-10 rounded-lg border-2 border-black flex items-center justify-center bg-white flex-shrink-0">
                            <Calendar className="w-5 h-5 text-[#4f46e5]" />
                          </div>
                          <div>
                            <p className="font-bold text-sm" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                              NAPLAN {yr}
                            </p>
                            <p className="text-xs text-gray-500">Year 7 past paper questions</p>
                          </div>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Footer */}
      <div className="border-t-2 border-black bg-white">
        <div className="max-w-5xl mx-auto px-4 py-6 text-center">
          <p className="text-sm text-gray-500">
            Aligned with the Australian Year 7 Mathematics Curriculum. Questions are AI-generated for variety.
          </p>
        </div>
      </div>
    </div>
  );
}
