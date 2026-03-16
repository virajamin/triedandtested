import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { BookOpen, Brain, BarChart3, Target, ArrowRight, Sparkles, Calculator, Ruler, PieChart } from "lucide-react";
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
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4" data-testid="features-grid">
          {[
            { icon: BookOpen, label: "50 Questions", sub: "AI-generated" },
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
                style={{ backgroundColor: ["#eef2ff", "#ecfdf5", "#fffbeb"][i] }}
              >
                <f.icon className="w-6 h-6" style={{ color: ["#4f46e5", "#059669", "#d97706"][i] }} />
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
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-20">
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
                <p className="text-sm text-gray-600 leading-relaxed">{topic.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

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
