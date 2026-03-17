import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Trophy, Target, TrendingUp, TrendingDown, RotateCcw, ChevronDown, ChevronUp, Check, X, Loader2, Home, Mail, Copy, Share2, CheckCircle } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from "recharts";
import axios from "axios";
import { toast } from "sonner";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const TOPIC_COLORS = {
  "Number & Algebra": "#4f46e5",
  "Measurement & Geometry": "#059669",
  "Statistics & Probability": "#d97706",
};

const GRADE_CONFIG = {
  "Outstanding": { emoji: "star", color: "#4f46e5", bg: "#eef2ff" },
  "Proficient": { emoji: "check", color: "#059669", bg: "#ecfdf5" },
  "Developing": { emoji: "trending", color: "#d97706", bg: "#fffbeb" },
  "Needs Improvement": { emoji: "target", color: "#ea580c", bg: "#fff7ed" },
  "Below Standard": { emoji: "target", color: "#dc2626", bg: "#fef2f2" },
};

function ScoreRing({ percentage, size = 180, strokeWidth = 14 }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const offset = circumference - (percentage / 100) * circumference;

  let color = "#ef4444";
  if (percentage >= 90) color = "#4f46e5";
  else if (percentage >= 75) color = "#059669";
  else if (percentage >= 60) color = "#d97706";
  else if (percentage >= 40) color = "#ea580c";

  return (
    <svg width={size} height={size} className="transform -rotate-90">
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="#e2e8f0"
        strokeWidth={strokeWidth}
      />
      <motion.circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={circumference}
        initial={{ strokeDashoffset: circumference }}
        animate={{ strokeDashoffset: offset }}
        transition={{ duration: 1.5, ease: "easeOut" }}
      />
    </svg>
  );
}

export default function ResultsPage() {
  const { sessionId } = useParams();
  const navigate = useNavigate();
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showAnswers, setShowAnswers] = useState(false);
  const [expandedTopic, setExpandedTopic] = useState(null);
  const [copied, setCopied] = useState(false);
  const [emailTo, setEmailTo] = useState("");
  const [emailSent, setEmailSent] = useState(false);

  useEffect(() => {
    loadResults();
  }, [sessionId]);

  const loadResults = async () => {
    try {
      const res = await axios.get(`${API}/exam/${sessionId}/results`);
      setResults(res.data);
    } catch (err) {
      toast.error("Failed to load results");
    }
    setLoading(false);
  };

  const getResultsUrl = () => window.location.href;

  const copyLink = () => {
    navigator.clipboard.writeText(getResultsUrl());
    setCopied(true);
    toast.success("Link copied to clipboard!");
    setTimeout(() => setCopied(false), 3000);
  };

  const buildEmailBody = () => {
    if (!results) return "";
    const topicLines = results.topic_breakdown
      .map((t) => `  ${t.topic}: ${t.correct}/${t.total} (${Math.round(t.percentage)}%)`)
      .join("\n");
    return `Hi,

I just completed a NAPLAN Year 7 Maths Practice Exam! Here are my results:

Score: ${results.correct_count}/${results.total_questions} (${Math.round(results.percentage)}%)
Grade: ${results.grade}

Topic Breakdown:
${topicLines}

${results.strengths?.length ? `Strengths: ${results.strengths.join(", ")}` : ""}
${results.weaknesses?.length ? `Areas to Improve: ${results.weaknesses.join(", ")}` : ""}

View full results: ${getResultsUrl()}

Try it yourself at: ${window.location.origin}`;
  };

  const sendEmail = () => {
    const subject = encodeURIComponent(
      `NAPLAN Maths Results: ${results.correct_count}/${results.total_questions} (${Math.round(results.percentage)}%)`
    );
    const body = encodeURIComponent(buildEmailBody());
    const to = encodeURIComponent(emailTo.trim());
    window.open(`mailto:${to}?subject=${subject}&body=${body}`, "_self");
    setEmailSent(true);
    toast.success("Email client opened!");
    setTimeout(() => setEmailSent(false), 3000);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="neo-card p-8 text-center">
          <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-[#4f46e5]" />
          <p className="font-bold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Calculating your results...
          </p>
        </div>
      </div>
    );
  }

  if (!results) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="neo-card p-8 text-center">
          <p className="font-bold mb-4">Results not found</p>
          <button className="neo-btn-primary" onClick={() => navigate("/")} data-testid="go-home-btn">
            Go Home
          </button>
        </div>
      </div>
    );
  }

  const gradeConfig = GRADE_CONFIG[results.grade] || GRADE_CONFIG["Developing"];

  const chartData = results.topic_breakdown.map((t) => ({
    name: t.topic.split(" & ")[0],
    fullName: t.topic,
    score: t.percentage,
    correct: t.correct,
    total: t.total,
    fill: TOPIC_COLORS[t.topic] || "#4f46e5",
  }));

  const pieData = [
    { name: "Correct", value: results.correct_count, fill: "#10b981" },
    { name: "Incorrect", value: results.total_questions - results.correct_count, fill: "#ef4444" },
  ];

  return (
    <div className="min-h-screen pb-12">
      {/* Header */}
      <div className="bg-white border-b-2 border-black">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1
            className="text-xl font-bold"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            data-testid="results-title"
          >
            Exam Results
          </h1>
          <button
            className="neo-btn-secondary text-sm inline-flex items-center gap-2"
            onClick={() => navigate("/")}
            data-testid="back-home-btn"
          >
            <Home className="w-4 h-4" />
            Home
          </button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 pt-8">
        {/* Score Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="neo-card p-8 md:p-10 mb-8 text-center"
          data-testid="score-card"
        >
          <div className="relative inline-block mb-4">
            <ScoreRing percentage={results.percentage} />
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span
                className="text-4xl md:text-5xl font-bold"
                style={{ fontFamily: "'Space Grotesk', sans-serif" }}
                data-testid="score-percentage"
              >
                {Math.round(results.percentage)}%
              </span>
              <span className="text-sm text-gray-500">
                {results.correct_count}/{results.total_questions}
              </span>
            </div>
          </div>

          <div
            className="inline-flex items-center rounded-full px-4 py-2 text-sm font-bold border-2 border-black mb-4"
            style={{ backgroundColor: gradeConfig.bg, color: gradeConfig.color }}
            data-testid="grade-badge"
          >
            <Trophy className="w-4 h-4 mr-2" />
            {results.grade}
          </div>

          <p className="text-gray-600 max-w-md mx-auto">
            {results.percentage >= 75
              ? "Great work! You have a strong understanding of Year 7 mathematics."
              : results.percentage >= 50
              ? "Good effort! Keep practising to improve your weaker areas."
              : "Keep going! Focus on the topics listed below to build your skills."}
          </p>
        </motion.div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Bar Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="neo-card p-6"
            data-testid="topic-chart"
          >
            <h3 className="font-bold text-lg mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Score by Topic
            </h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={chartData} layout="vertical" margin={{ left: 10, right: 20 }}>
                <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 12 }} />
                <YAxis
                  type="category"
                  dataKey="name"
                  tick={{ fontSize: 12, fontWeight: 600 }}
                  width={85}
                />
                <Tooltip
                  formatter={(val) => [`${val}%`, "Score"]}
                  contentStyle={{
                    border: "2px solid black",
                    borderRadius: "8px",
                    boxShadow: "4px 4px 0px rgba(0,0,0,1)",
                    fontFamily: "'Outfit', sans-serif",
                  }}
                />
                <Bar dataKey="score" radius={[0, 6, 6, 0]} barSize={32}>
                  {chartData.map((entry, i) => (
                    <Cell key={i} fill={entry.fill} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Pie Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="neo-card p-6"
            data-testid="pie-chart"
          >
            <h3 className="font-bold text-lg mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Overall Breakdown
            </h3>
            <div className="flex items-center justify-center">
              <ResponsiveContainer width={200} height={200}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={85}
                    paddingAngle={3}
                    dataKey="value"
                    stroke="#000"
                    strokeWidth={2}
                  >
                    {pieData.map((entry, i) => (
                      <Cell key={i} fill={entry.fill} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      border: "2px solid black",
                      borderRadius: "8px",
                      boxShadow: "4px 4px 0px rgba(0,0,0,1)",
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="ml-4 space-y-3">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded border-2 border-black" style={{ backgroundColor: "#10b981" }} />
                  <span className="text-sm font-bold">Correct: {results.correct_count}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded border-2 border-black" style={{ backgroundColor: "#ef4444" }} />
                  <span className="text-sm font-bold">Incorrect: {results.total_questions - results.correct_count}</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Topic Breakdown Details */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-8"
          data-testid="topic-breakdown"
        >
          <h3 className="font-bold text-xl mb-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            Topic Breakdown
          </h3>
          <div className="space-y-4">
            {results.topic_breakdown.map((topic, i) => (
              <div key={topic.topic} className="neo-card overflow-hidden">
                <button
                  className="w-full p-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                  onClick={() => setExpandedTopic(expandedTopic === i ? null : i)}
                  data-testid={`topic-expand-${i}`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className="w-12 h-12 rounded-lg border-2 border-black flex items-center justify-center font-bold text-lg"
                      style={{
                        backgroundColor: TOPIC_COLORS[topic.topic] ? `${TOPIC_COLORS[topic.topic]}20` : "#f0f0f0",
                        color: TOPIC_COLORS[topic.topic] || "#333",
                        fontFamily: "'Space Grotesk', sans-serif",
                      }}
                    >
                      {Math.round(topic.percentage)}%
                    </div>
                    <div>
                      <p className="font-bold" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                        {topic.topic}
                      </p>
                      <p className="text-sm text-gray-500">
                        {topic.correct} of {topic.total} correct
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-24 h-3 rounded-full border-2 border-black overflow-hidden bg-gray-200">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${topic.percentage}%`,
                          backgroundColor: TOPIC_COLORS[topic.topic] || "#4f46e5",
                        }}
                      />
                    </div>
                    {expandedTopic === i ? (
                      <ChevronUp className="w-5 h-5" />
                    ) : (
                      <ChevronDown className="w-5 h-5" />
                    )}
                  </div>
                </button>
                {expandedTopic === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    className="border-t-2 border-black px-5 py-4 bg-gray-50"
                  >
                    <div className="space-y-2">
                      {topic.subtopic_details.map((sub, j) => (
                        <div key={j} className="flex items-center justify-between py-2 px-3 rounded-lg bg-white border border-gray-200">
                          <span className="text-sm">{sub.subtopic}</span>
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-gray-500">
                              {sub.correct}/{sub.total}
                            </span>
                            <span
                              className="text-xs font-bold px-2 py-0.5 rounded-full border"
                              style={{
                                backgroundColor: sub.percentage >= 75 ? "#d1fae5" : sub.percentage >= 50 ? "#fef9c3" : "#fee2e2",
                                color: sub.percentage >= 75 ? "#059669" : sub.percentage >= 50 ? "#d97706" : "#dc2626",
                                borderColor: sub.percentage >= 75 ? "#10b981" : sub.percentage >= 50 ? "#fbbf24" : "#ef4444",
                              }}
                            >
                              {Math.round(sub.percentage)}%
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Strengths & Weaknesses */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {results.strengths?.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="neo-card p-6"
              data-testid="strengths-card"
            >
              <div className="flex items-center gap-2 mb-4">
                <TrendingUp className="w-5 h-5 text-[#059669]" />
                <h3 className="font-bold text-lg" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  Strengths
                </h3>
              </div>
              <ul className="space-y-2">
                {results.strengths.map((s, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm">
                    <Check className="w-4 h-4 text-[#10b981] flex-shrink-0 mt-0.5" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}

          {results.weaknesses?.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="neo-card p-6"
              data-testid="weaknesses-card"
            >
              <div className="flex items-center gap-2 mb-4">
                <TrendingDown className="w-5 h-5 text-[#ef4444]" />
                <h3 className="font-bold text-lg" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  Areas to Improve
                </h3>
              </div>
              <ul className="space-y-2">
                {results.weaknesses.map((w, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm">
                    <Target className="w-4 h-4 text-[#ef4444] flex-shrink-0 mt-0.5" />
                    <span>{w}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          )}
        </div>

        {/* Share Results Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75 }}
          className="neo-card p-6 mb-8"
          data-testid="share-section"
        >
          <div className="flex items-center gap-2 mb-4">
            <Share2 className="w-5 h-5 text-[#4f46e5]" />
            <h3 className="font-bold text-lg" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              Share Results
            </h3>
          </div>

          <p className="text-sm text-gray-600 mb-4">
            Share your exam results with a parent, teacher, or tutor via email.
          </p>

          {/* Copy Link */}
          <div className="flex gap-2 mb-4">
            <div className="flex-1 p-3 bg-gray-50 border-2 border-gray-200 rounded-lg text-sm text-gray-600 truncate">
              {getResultsUrl()}
            </div>
            <button
              onClick={copyLink}
              className="neo-btn-secondary text-sm inline-flex items-center gap-1.5 px-4"
              data-testid="copy-link-btn"
            >
              {copied ? <CheckCircle className="w-4 h-4 text-[#10b981]" /> : <Copy className="w-4 h-4" />}
              {copied ? "Copied" : "Copy"}
            </button>
          </div>

          {/* Email */}
          <div className="flex gap-2">
            <input
              type="email"
              placeholder="Enter email address"
              value={emailTo}
              onChange={(e) => setEmailTo(e.target.value)}
              className="flex-1 p-3 border-2 border-black rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#4f46e5]"
              style={{ boxShadow: "2px 2px 0px 0px rgba(0,0,0,1)" }}
              data-testid="share-email-input"
            />
            <button
              onClick={sendEmail}
              disabled={!emailTo.trim() || !emailTo.includes("@")}
              className="neo-btn-primary text-sm inline-flex items-center gap-1.5 px-5 py-3"
              data-testid="share-email-btn"
            >
              {emailSent ? <CheckCircle className="w-4 h-4" /> : <Mail className="w-4 h-4" />}
              {emailSent ? "Sent" : "Email"}
            </button>
          </div>
        </motion.div>

        {/* Question Review */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="mb-8"
          data-testid="answers-review"
        >
          <button
            className="neo-btn-secondary w-full flex items-center justify-center gap-2 mb-4"
            onClick={() => setShowAnswers(!showAnswers)}
            data-testid="toggle-answers-btn"
          >
            {showAnswers ? "Hide" : "Review"} All Answers
            {showAnswers ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>

          {showAnswers && (
            <div className="space-y-3">
              {results.answers?.map((a, i) => (
                <div
                  key={i}
                  className={`neo-card p-4 ${a.is_correct ? "border-l-4" : "border-l-4"}`}
                  style={{ borderLeftColor: a.is_correct ? "#10b981" : "#ef4444" }}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className="w-8 h-8 rounded-full border-2 border-black flex items-center justify-center flex-shrink-0 text-xs font-bold"
                      style={{
                        backgroundColor: a.is_correct ? "#d1fae5" : "#fee2e2",
                        fontFamily: "'Space Grotesk', sans-serif",
                      }}
                    >
                      {a.is_correct ? <Check className="w-4 h-4 text-[#10b981]" /> : <X className="w-4 h-4 text-[#ef4444]" />}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span className="text-xs font-bold text-gray-400">Q{a.question_number}</span>
                        <span
                          className="text-xs px-2 py-0.5 rounded-full border"
                          style={{
                            backgroundColor: TOPIC_COLORS[a.topic] ? `${TOPIC_COLORS[a.topic]}15` : "#f0f0f0",
                            color: TOPIC_COLORS[a.topic] || "#333",
                            borderColor: TOPIC_COLORS[a.topic] || "#ccc",
                          }}
                        >
                          {a.topic}
                        </span>
                      </div>
                      <p className="text-sm font-medium mb-2">{a.question_text}</p>
                      <div className="text-xs text-gray-500">
                        Your answer: <strong>{a.options?.[a.selected_option]}</strong>
                        {!a.is_correct && (
                          <>
                            {" | "}Correct: <strong className="text-[#059669]">{a.options?.[a.correct_answer]}</strong>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </motion.div>

        {/* Retry Button */}
        <div className="text-center pb-8">
          <motion.button
            data-testid="retry-exam-btn"
            onClick={() => navigate("/")}
            className="neo-btn-primary text-lg px-10 py-4 inline-flex items-center gap-3"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <RotateCcw className="w-5 h-5" />
            Try Again
          </motion.button>
        </div>
      </div>
    </div>
  );
}
