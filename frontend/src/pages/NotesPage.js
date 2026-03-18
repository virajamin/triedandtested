import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Home, BookOpen, ChevronDown, ChevronUp, Calculator, Ruler, PieChart, Search, Lightbulb, FileText, CheckCircle } from "lucide-react";
import { NOTES_DATA } from "@/data/notesData";

const TOPIC_ICONS = {
  "Number & Algebra": Calculator,
  "Measurement & Geometry": Ruler,
  "Statistics & Probability": PieChart,
};

function SubtopicCard({ subtopic, topicColor, isOpen, onToggle }) {
  return (
    <div className="neo-card overflow-hidden" data-testid={`subtopic-card-${subtopic.title.replace(/\s+/g, "-").toLowerCase()}`}>
      <button
        onClick={onToggle}
        className="w-full p-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors gap-4"
        data-testid={`subtopic-toggle-${subtopic.title.replace(/\s+/g, "-").toLowerCase()}`}
      >
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <div
            className="w-10 h-10 rounded-lg border-2 border-black flex items-center justify-center flex-shrink-0"
            style={{ backgroundColor: `${topicColor}15` }}
          >
            <BookOpen className="w-5 h-5" style={{ color: topicColor }} />
          </div>
          <span className="font-bold text-base" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
            {subtopic.title}
          </span>
        </div>
        <div className="flex items-center gap-2 flex-shrink-0">
          <span className="text-xs text-gray-400 hidden sm:inline">
            {subtopic.keyPoints.length} points
          </span>
          {isOpen ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
        </div>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="border-t-2 border-black px-5 py-6 space-y-6">
              {/* Key Points */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <CheckCircle className="w-4 h-4" style={{ color: topicColor }} />
                  <h4
                    className="font-bold text-sm uppercase tracking-wider"
                    style={{ color: topicColor, fontFamily: "'Space Grotesk', sans-serif" }}
                  >
                    Key Points
                  </h4>
                </div>
                <ul className="space-y-2">
                  {subtopic.keyPoints.map((point, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm leading-relaxed">
                      <span
                        className="w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 text-[10px] font-bold mt-0.5"
                        style={{ borderColor: topicColor, color: topicColor }}
                      >
                        {i + 1}
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Formulas */}
              {subtopic.formulas.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <FileText className="w-4 h-4" style={{ color: topicColor }} />
                    <h4
                      className="font-bold text-sm uppercase tracking-wider"
                      style={{ color: topicColor, fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      Formulas & Rules
                    </h4>
                  </div>
                  <div className="space-y-2">
                    {subtopic.formulas.map((f, i) => (
                      <div
                        key={i}
                        className="p-3 rounded-lg border-2 border-dashed"
                        style={{ borderColor: `${topicColor}60`, backgroundColor: `${topicColor}08` }}
                      >
                        <p className="text-xs font-bold mb-1" style={{ color: topicColor }}>{f.label}</p>
                        <p className="text-sm font-medium" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{f.value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Worked Examples */}
              {subtopic.examples.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 mb-3">
                    <Lightbulb className="w-4 h-4" style={{ color: topicColor }} />
                    <h4
                      className="font-bold text-sm uppercase tracking-wider"
                      style={{ color: topicColor, fontFamily: "'Space Grotesk', sans-serif" }}
                    >
                      Worked Examples
                    </h4>
                  </div>
                  <div className="space-y-3">
                    {subtopic.examples.map((ex, i) => (
                      <div key={i} className="bg-white border-2 border-gray-200 rounded-lg p-4">
                        <p className="text-sm font-bold mb-2">
                          <span className="text-gray-400 mr-1">Q:</span> {ex.question}
                        </p>
                        <div
                          className="text-sm p-3 rounded-lg"
                          style={{ backgroundColor: `${topicColor}10` }}
                        >
                          <span className="font-bold mr-1" style={{ color: topicColor }}>A:</span>
                          <span className="whitespace-pre-line">{ex.solution}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function NotesPage() {
  const navigate = useNavigate();
  const [activeTopic, setActiveTopic] = useState(0);
  const [openSubtopics, setOpenSubtopics] = useState({});
  const [searchQuery, setSearchQuery] = useState("");

  const toggleSubtopic = (key) => {
    setOpenSubtopics((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const expandAll = () => {
    const all = {};
    NOTES_DATA[activeTopic].subtopics.forEach((_, i) => {
      all[`${activeTopic}-${i}`] = true;
    });
    setOpenSubtopics((prev) => ({ ...prev, ...all }));
  };

  const collapseAll = () => {
    const cleared = {};
    NOTES_DATA[activeTopic].subtopics.forEach((_, i) => {
      cleared[`${activeTopic}-${i}`] = false;
    });
    setOpenSubtopics((prev) => ({ ...prev, ...cleared }));
  };

  const currentTopic = NOTES_DATA[activeTopic];
  const TopicIcon = TOPIC_ICONS[currentTopic.topic] || BookOpen;

  // Filter subtopics by search
  const filteredSubtopics = currentTopic.subtopics.filter((sub) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      sub.title.toLowerCase().includes(q) ||
      sub.keyPoints.some((p) => p.toLowerCase().includes(q)) ||
      sub.formulas.some((f) => f.label.toLowerCase().includes(q) || f.value.toLowerCase().includes(q)) ||
      sub.examples.some((e) => e.question.toLowerCase().includes(q) || e.solution.toLowerCase().includes(q))
    );
  });

  return (
    <div className="min-h-screen pb-12">
      {/* Header */}
      <div className="bg-white border-b-2 border-black sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <BookOpen className="w-5 h-5 text-[#4f46e5]" />
            <h1
              className="text-xl font-bold"
              style={{ fontFamily: "'Space Grotesk', sans-serif" }}
              data-testid="notes-title"
            >
              Revision Notes
            </h1>
          </div>
          <button
            className="neo-btn-secondary text-sm inline-flex items-center gap-2"
            onClick={() => navigate("/")}
            data-testid="notes-home-btn"
          >
            <Home className="w-4 h-4" />
            Home
          </button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 pt-8">
        {/* Intro */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h2
            className="text-3xl md:text-4xl font-bold mb-3"
            style={{ fontFamily: "'Space Grotesk', sans-serif" }}
            data-testid="notes-heading"
          >
            Year 7 Maths Notes
          </h2>
          <p className="text-gray-600 text-base md:text-lg max-w-2xl mx-auto">
            Complete revision notes covering every topic and subtopic. Review key points, formulas, and worked examples before your exam.
          </p>
        </motion.div>

        {/* Topic Tabs */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6" data-testid="topic-tabs">
          {NOTES_DATA.map((topic, i) => {
            const Icon = TOPIC_ICONS[topic.topic] || BookOpen;
            const isActive = activeTopic === i;
            return (
              <button
                key={topic.topic}
                onClick={() => { setActiveTopic(i); setSearchQuery(""); }}
                className={`flex-1 p-4 rounded-xl border-2 border-black flex items-center gap-3 transition-all text-left ${
                  isActive
                    ? "shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
                    : "hover:bg-gray-50"
                }`}
                style={isActive ? { backgroundColor: topic.bgColor } : { backgroundColor: "white" }}
                data-testid={`topic-tab-${i}`}
              >
                <Icon className="w-6 h-6 flex-shrink-0" style={{ color: topic.color }} />
                <div>
                  <p
                    className="font-bold text-sm"
                    style={{ fontFamily: "'Space Grotesk', sans-serif", color: isActive ? topic.color : "#1a1a2e" }}
                  >
                    {topic.topic}
                  </p>
                  <p className="text-xs text-gray-500">{topic.subtopics.length} subtopics</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Search + Controls */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              placeholder="Search notes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border-2 border-black rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#4f46e5]"
              style={{ boxShadow: "2px 2px 0px 0px rgba(0,0,0,1)" }}
              data-testid="notes-search"
            />
          </div>
          <div className="flex gap-2">
            <button
              onClick={expandAll}
              className="neo-btn-secondary text-xs px-4 py-2"
              data-testid="expand-all-btn"
            >
              Expand All
            </button>
            <button
              onClick={collapseAll}
              className="neo-btn-secondary text-xs px-4 py-2"
              data-testid="collapse-all-btn"
            >
              Collapse All
            </button>
          </div>
        </div>

        {/* Topic Header */}
        <motion.div
          key={activeTopic}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div className="flex items-center gap-3 mb-6">
            <div
              className="w-10 h-10 rounded-lg border-2 border-black flex items-center justify-center"
              style={{ backgroundColor: currentTopic.bgColor }}
            >
              <TopicIcon className="w-5 h-5" style={{ color: currentTopic.color }} />
            </div>
            <div>
              <h3
                className="font-bold text-xl"
                style={{ fontFamily: "'Space Grotesk', sans-serif", color: currentTopic.color }}
                data-testid="active-topic-name"
              >
                {currentTopic.topic}
              </h3>
              <p className="text-xs text-gray-500">
                {filteredSubtopics.length} of {currentTopic.subtopics.length} subtopics
                {searchQuery && " matching search"}
              </p>
            </div>
          </div>

          {/* Subtopic Cards */}
          <div className="space-y-4 mb-8">
            {filteredSubtopics.length === 0 ? (
              <div className="neo-card p-8 text-center">
                <Search className="w-8 h-8 mx-auto mb-3 text-gray-300" />
                <p className="font-bold text-gray-500" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                  No matching notes found
                </p>
                <p className="text-sm text-gray-400 mt-1">Try a different search term</p>
              </div>
            ) : (
              filteredSubtopics.map((sub, i) => {
                const originalIndex = currentTopic.subtopics.indexOf(sub);
                const key = `${activeTopic}-${originalIndex}`;
                return (
                  <SubtopicCard
                    key={key}
                    subtopic={sub}
                    topicColor={currentTopic.color}
                    isOpen={!!openSubtopics[key]}
                    onToggle={() => toggleSubtopic(key)}
                  />
                );
              })
            )}
          </div>
        </motion.div>

        {/* Back to exam CTA */}
        <div className="text-center py-8">
          <p className="text-gray-500 text-sm mb-4">Ready to test your knowledge?</p>
          <button
            onClick={() => navigate("/")}
            className="neo-btn-primary text-base px-8 py-3 inline-flex items-center gap-2"
            data-testid="notes-start-exam-btn"
          >
            Start an Exam
          </button>
        </div>
      </div>
    </div>
  );
}
