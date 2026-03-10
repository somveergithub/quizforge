import { useState, useEffect, useRef } from "react";

// ─── Static Dataset ────────────────────────────────────────────────────────────
const DATASET = {
  Python: [
    { id: "py1", type: "mcq_single", difficulty: "easy", subtopic: "Basics", question: "What is the output of `type([])`?", options: ["<class 'list'>", "<class 'array'>", "<class 'tuple'>", "<class 'dict'>"], answer: 0, explanation: "`[]` creates an empty list, so `type([])` returns `<class 'list'>`." },
    { id: "py2", type: "true_false", difficulty: "easy", subtopic: "Basics", question: "Python is a statically typed language.", options: ["True", "False"], answer: 1, explanation: "Python is dynamically typed — variable types are determined at runtime." },
    { id: "py3", type: "mcq_single", difficulty: "medium", subtopic: "OOP", question: "Which method is called when an object is created in Python?", options: ["__create__", "__init__", "__new__", "__start__"], answer: 1, explanation: "`__init__` is the constructor method called when a new object is instantiated." },
    { id: "py4", type: "mcq_multi", difficulty: "medium", subtopic: "Data Structures", question: "Which of the following are immutable in Python?", options: ["List", "Tuple", "String", "Dictionary"], answer: [1, 2], explanation: "Tuples and Strings are immutable — their contents cannot be changed after creation." },
    { id: "py5", type: "mcq_single", difficulty: "hard", subtopic: "Decorators", question: "What does a decorator essentially do in Python?", options: ["Adds color to output", "Wraps a function to extend its behavior", "Optimizes code at compile time", "Creates a new class"], answer: 1, explanation: "A decorator wraps a function, allowing you to add behavior before/after the function runs without modifying it directly." },
    { id: "py6", type: "open_text", difficulty: "medium", subtopic: "Comprehensions", question: "Write a list comprehension that returns squares of even numbers from 1 to 10.", answer: "[x**2 for x in range(1,11) if x%2==0]", explanation: "The comprehension filters even numbers with `if x%2==0` and squares them with `x**2`." },
    { id: "py7", type: "mcq_single", difficulty: "hard", subtopic: "Async", question: "What keyword is used to define a coroutine in Python?", options: ["coroutine def", "async def", "await def", "yield def"], answer: 1, explanation: "`async def` defines a coroutine function that can be awaited." },
  ],
  JavaScript: [
    { id: "js1", type: "mcq_single", difficulty: "easy", subtopic: "Basics", question: "Which of the following is NOT a JavaScript data type?", options: ["undefined", "boolean", "character", "symbol"], answer: 2, explanation: "JavaScript has no `character` type. Characters are just single-character strings." },
    { id: "js2", type: "true_false", difficulty: "easy", subtopic: "Basics", question: "`null == undefined` evaluates to `true` in JavaScript.", options: ["True", "False"], answer: 0, explanation: "With loose equality (`==`), `null == undefined` is `true`, but `null === undefined` is `false`." },
    { id: "js3", type: "mcq_single", difficulty: "medium", subtopic: "Closures", question: "What is a closure in JavaScript?", options: ["A function with no return value", "A function that remembers its outer scope", "A sealed object", "An immediately invoked function"], answer: 1, explanation: "A closure is a function that retains access to its lexical scope even when executed outside that scope." },
    { id: "js4", type: "mcq_multi", difficulty: "medium", subtopic: "ES6+", question: "Which are ES6+ features?", options: ["var declarations", "Arrow functions", "Template literals", "Promises"], answer: [1, 2, 3], explanation: "Arrow functions, template literals, and Promises were all introduced in ES6 (2015). `var` predates ES6." },
    { id: "js5", type: "mcq_single", difficulty: "hard", subtopic: "Event Loop", question: "Which executes first in the JavaScript event loop?", options: ["setTimeout callback", "Promise .then()", "Synchronous code", "setInterval callback"], answer: 2, explanation: "Synchronous code runs first (call stack), then microtasks (Promises), then macrotasks (setTimeout)." },
  ],
  SQL: [
    { id: "sq1", type: "mcq_single", difficulty: "easy", subtopic: "Basics", question: "Which SQL statement is used to retrieve data?", options: ["GET", "FETCH", "SELECT", "PULL"], answer: 2, explanation: "`SELECT` is the standard SQL command to query and retrieve data from tables." },
    { id: "sq2", type: "true_false", difficulty: "easy", subtopic: "Basics", question: "SQL is case-sensitive for keywords like SELECT and WHERE.", options: ["True", "False"], answer: 1, explanation: "SQL keywords are case-insensitive. `select`, `SELECT`, and `Select` are all valid." },
    { id: "sq3", type: "mcq_single", difficulty: "medium", subtopic: "Joins", question: "What does a LEFT JOIN return?", options: ["Only matching rows", "All rows from right table", "All rows from left table + matching from right", "Only non-matching rows"], answer: 2, explanation: "LEFT JOIN returns all rows from the left table and matched rows from the right. Unmatched right rows are NULL." },
    { id: "sq4", type: "mcq_single", difficulty: "hard", subtopic: "Optimization", question: "Which clause is evaluated LAST in a SQL SELECT query?", options: ["WHERE", "HAVING", "ORDER BY", "GROUP BY"], answer: 2, explanation: "SQL logical processing order: FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY." },
  ],
  React: [
    { id: "re1", type: "mcq_single", difficulty: "easy", subtopic: "Basics", question: "What is JSX?", options: ["A new programming language", "JavaScript XML — syntax extension", "A CSS framework", "A testing library"], answer: 1, explanation: "JSX is a syntax extension for JavaScript that looks like HTML, compiled to `React.createElement()` calls." },
    { id: "re2", type: "true_false", difficulty: "easy", subtopic: "State", question: "Calling `setState` always immediately updates the component state.", options: ["True", "False"], answer: 1, explanation: "`setState` (and `useState` setter) are asynchronous — React batches updates for performance." },
    { id: "re3", type: "mcq_single", difficulty: "medium", subtopic: "Hooks", question: "Which hook runs after every render by default?", options: ["useLayoutEffect", "useEffect", "useMemo", "useCallback"], answer: 1, explanation: "`useEffect` with no dependency array runs after every render. Add `[]` for mount-only behavior." },
    { id: "re4", type: "mcq_multi", difficulty: "hard", subtopic: "Performance", question: "Which hooks help optimize React performance?", options: ["useState", "useMemo", "useCallback", "useRef"], answer: [1, 2], explanation: "`useMemo` memoizes values and `useCallback` memoizes functions, preventing unnecessary recalculations." },
  ],
  "Data Structures & Algorithms": [
    { id: "ds1", type: "mcq_single", difficulty: "easy", subtopic: "Arrays", question: "What is the time complexity of accessing an element by index in an array?", options: ["O(n)", "O(log n)", "O(1)", "O(n²)"], answer: 2, explanation: "Array index access is O(1) — direct memory address calculation makes it constant time." },
    { id: "ds2", type: "mcq_single", difficulty: "medium", subtopic: "Trees", question: "What is the height of a balanced binary tree with n nodes?", options: ["O(n)", "O(log n)", "O(n log n)", "O(1)"], answer: 1, explanation: "A balanced binary tree has height O(log n), which is why operations like search are efficient." },
    { id: "ds3", type: "mcq_single", difficulty: "hard", subtopic: "Dynamic Programming", question: "What is the key principle behind dynamic programming?", options: ["Divide and conquer without overlap", "Storing results of overlapping subproblems", "Greedy local optimization", "Backtracking exhaustively"], answer: 1, explanation: "DP stores (memoizes) solutions to subproblems to avoid redundant computation — optimal substructure + overlapping subproblems." },
    { id: "ds4", type: "mcq_multi", difficulty: "medium", subtopic: "Sorting", question: "Which sorting algorithms have O(n log n) average complexity?", options: ["Bubble Sort", "Merge Sort", "Quick Sort", "Insertion Sort"], answer: [1, 2], explanation: "Merge Sort is always O(n log n). Quick Sort averages O(n log n) but worst-case O(n²)." },
  ],
  "System Design": [
    { id: "sd1", type: "mcq_single", difficulty: "easy", subtopic: "Basics", question: "What does 'scalability' mean in system design?", options: ["Security of the system", "Ability to handle growing load", "Code readability", "Database normalization"], answer: 1, explanation: "Scalability refers to a system's ability to handle increased load gracefully — either vertically or horizontally." },
    { id: "sd2", type: "mcq_single", difficulty: "medium", subtopic: "CAP Theorem", question: "According to the CAP theorem, a distributed system can guarantee at most how many of the three properties?", options: ["1", "2", "3", "All 3 with trade-offs"], answer: 1, explanation: "CAP theorem states you can only guarantee 2 of 3: Consistency, Availability, Partition Tolerance." },
    { id: "sd3", type: "mcq_single", difficulty: "hard", subtopic: "Caching", question: "Which caching strategy writes to cache and DB simultaneously?", options: ["Cache-aside", "Write-through", "Write-back", "Read-through"], answer: 1, explanation: "Write-through updates both cache and database on every write — ensuring consistency at the cost of write latency." },
  ],
};

const TOPICS = ["Python", "JavaScript", "SQL", "React", "Data Structures & Algorithms", "System Design"];
const TOPIC_ICONS = { Python: "🐍", JavaScript: "⚡", SQL: "🗄️", React: "⚛️", "Data Structures & Algorithms": "🌲", "System Design": "🏗️" };
const BADGES = [
  { id: "first_session", label: "First Step", icon: "🎯", condition: (stats) => stats.totalSessions >= 1 },
  { id: "streak_5", label: "On Fire", icon: "🔥", condition: (stats) => stats.bestStreak >= 5 },
  { id: "perfect", label: "Perfectionist", icon: "💎", condition: (stats) => stats.perfectSessions >= 1 },
  { id: "century", label: "Centurion", icon: "💯", condition: (stats) => stats.totalXP >= 100 },
  { id: "explorer", label: "Explorer", icon: "🗺️", condition: (stats) => stats.topicsExplored >= 3 },
  { id: "endless_10", label: "Unstoppable", icon: "♾️", condition: (stats) => stats.endlessMax >= 10 },
  { id: "endless_25", label: "Marathon", icon: "🏃", condition: (stats) => stats.endlessMax >= 25 },
];

// ─── Utilities ─────────────────────────────────────────────────────────────────
function shuffle(arr) { return [...arr].sort(() => Math.random() - 0.5); }
function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

// ─── Claude API Call ───────────────────────────────────────────────────────────
async function callClaude(messages, systemPrompt) {
  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1000,
      system: systemPrompt,
      messages,
    }),
  });
  const data = await response.json();
  return data.content?.map(b => b.text || "").join("") || "";
}

async function validateCustomTopic(topic) {
  const result = await callClaude(
    [{ role: "user", content: `Is "${topic}" a computer science or software engineering topic? Reply only with JSON: {"valid": true/false, "reason": "short reason"}` }],
    "You validate whether topics are CS-related. Reply only with valid JSON, no markdown."
  );
  try { return JSON.parse(result.replace(/```json|```/g, "").trim()); }
  catch { return { valid: false, reason: "Could not validate" }; }
}

async function generateAIQuestion(topic, subtopic, difficulty, conversationHistory, lastAnswer, askedQuestions = []) {
  const avoidList = askedQuestions.length > 0
    ? `\n\nIMPORTANT: Do NOT repeat or closely paraphrase any of these already-asked questions:\n${askedQuestions.slice(-8).map((q, i) => `${i + 1}. ${q}`).join("\n")}`
    : "";

  const historyContext = conversationHistory.length > 0
    ? `Previous Q&A in this session:\n${conversationHistory.map(h => `Q: ${h.question}\nUser answered: ${h.userAnswer}`).join("\n\n")}\n\nBased on the user's last answer: "${lastAnswer}", generate an adaptive follow-up question at ${difficulty} difficulty.${avoidList}`
    : `Generate a fresh ${difficulty} question about ${topic}${subtopic ? ` focusing on ${subtopic}` : ""}.${avoidList}`;

  const result = await callClaude(
    [{ role: "user", content: historyContext }],
    `You are a CS quiz generator for the topic: ${topic}. Generate exactly one ${difficulty}-difficulty question. Vary question types and subtopics — do not repeat similar questions. Return ONLY valid JSON in this format (no markdown):
{
  "type": "mcq_single" | "mcq_multi" | "true_false" | "open_text",
  "difficulty": "${difficulty}",
  "subtopic": "string",
  "question": "string",
  "options": ["a","b","c","d"] (omit for open_text),
  "answer": 0 (index for mcq_single/true_false) | [0,1] (indices for mcq_multi) | "expected answer string" (for open_text),
  "explanation": "clear explanation of the correct answer"
}`
  );
  try {
    const parsed = JSON.parse(result.replace(/```json|```/g, "").trim());
    parsed.id = "ai_" + Date.now();
    parsed.isAI = true;
    return parsed;
  } catch { return null; }
}

async function evaluateOpenText(question, userAnswer, correctAnswer, topic) {
  const result = await callClaude(
    [{ role: "user", content: `Topic: ${topic}\nQuestion: ${question}\nExpected answer context: ${correctAnswer}\nUser's answer: ${userAnswer}\n\nIs the user's answer correct or substantially correct? Reply only with JSON: {"correct": true/false, "feedback": "brief constructive feedback (1-2 sentences)"}` }],
    "You evaluate open-text quiz answers. Be fair — accept conceptually correct answers even if wording differs. Reply only with valid JSON, no markdown."
  );
  try { return JSON.parse(result.replace(/```json|```/g, "").trim()); }
  catch { return { correct: false, feedback: "Could not evaluate. Please try again." }; }
}

async function getHint(question, topic) {
  const result = await callClaude(
    [{ role: "user", content: `Give a subtle hint for this question without revealing the answer.\nTopic: ${topic}\nQuestion: ${question}` }],
    "You give helpful but non-spoiling hints for quiz questions. Keep hints to 1-2 sentences."
  );
  return result;
}

// ─── Storage Helpers ───────────────────────────────────────────────────────────
async function loadUser(name) {
  try {
    const key = `user:${name.toLowerCase()}`;
    const r = await window.storage.get(key);
    return r ? JSON.parse(r.value) : null;
  } catch { return null; }
}

async function saveUser(user) {
  try {
    const key = `user:${user.name.toLowerCase()}`;
    await window.storage.set(key, JSON.stringify(user));
  } catch {}
}

function createNewUser(name) {
  return {
    name,
    totalXP: 0,
    totalSessions: 0,
    perfectSessions: 0,
    bestStreak: 0,
    topicsExplored: 0,
    topicsSet: [],
    badges: [],
    topicStats: {},
    endlessMax: 0,
  };
}

function computeBadges(user) {
  const earned = [];
  for (const badge of BADGES) {
    if (!user.badges.includes(badge.id) && badge.condition(user)) {
      earned.push(badge.id);
    }
  }
  return earned;
}

// ─── Components ────────────────────────────────────────────────────────────────

function Spinner() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10, color: "#a78bfa" }}>
      <div style={{ width: 20, height: 20, border: "3px solid #a78bfa", borderTop: "3px solid transparent", borderRadius: "50%", animation: "spin 0.8s linear infinite" }} />
      <span style={{ fontFamily: "mono", fontSize: 13 }}>Thinking...</span>
    </div>
  );
}

function XPBar({ xp }) {
  const level = Math.floor(xp / 100) + 1;
  const pct = (xp % 100);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <span style={{ fontSize: 11, color: "#a78bfa", fontWeight: 700, letterSpacing: 1 }}>LVL {level}</span>
      <div style={{ flex: 1, height: 6, background: "#1e1b4b", borderRadius: 99 }}>
        <div style={{ width: `${pct}%`, height: "100%", background: "linear-gradient(90deg,#7c3aed,#a78bfa)", borderRadius: 99, transition: "width 0.6s ease" }} />
      </div>
      <span style={{ fontSize: 11, color: "#6b7280" }}>{xp} XP</span>
    </div>
  );
}

function QuestionCard({ q, topic, onAnswer, onHint, hint, hintUsed, loading, answered, userAnswer, correct }) {
  const [selected, setSelected] = useState([]);
  const [textAnswer, setTextAnswer] = useState("");

  useEffect(() => { setSelected([]); setTextAnswer(""); }, [q.id]);

  const isMulti = q.type === "mcq_multi";
  const isText = q.type === "open_text";

  const toggleOption = (i) => {
    if (answered) return;
    if (isMulti) setSelected(prev => prev.includes(i) ? prev.filter(x => x !== i) : [...prev, i]);
    else setSelected([i]);
  };

  const submit = () => {
    if (answered || loading) return;
    if (isText) onAnswer(textAnswer);
    else if (selected.length > 0) onAnswer(isMulti ? selected : selected[0]);
  };

  const diffColor = { easy: "#10b981", medium: "#f59e0b", hard: "#ef4444" }[q.difficulty] || "#a78bfa";

  return (
    <div style={{ background: "#0f0a2e", border: "1px solid #2d1f6e", borderRadius: 18, padding: "28px 32px", maxWidth: 660, width: "100%", boxShadow: "0 0 40px #7c3aed22" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 18, alignItems: "center" }}>
        <span style={{ background: diffColor + "22", color: diffColor, padding: "3px 12px", borderRadius: 99, fontSize: 11, fontWeight: 700, letterSpacing: 1, textTransform: "uppercase" }}>{q.difficulty}</span>
        <span style={{ fontSize: 11, color: "#6b7280" }}>{q.subtopic} {q.isAI && <span style={{ color: "#a78bfa" }}>✦ AI</span>}</span>
      </div>

      <p style={{ fontSize: 17, lineHeight: 1.6, color: "#e5e7eb", marginBottom: 24, fontFamily: "'Georgia', serif" }}>{q.question}</p>

      {!isText && q.options && (
        <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 20 }}>
          {q.options.map((opt, i) => {
            const isCorrectAnswer = Array.isArray(q.answer) ? q.answer.includes(i) : q.answer === i;
            const isUserSelected = Array.isArray(userAnswer) ? userAnswer.includes(i) : userAnswer === i;
            let bg = "#1a1040", border = "#2d1f6e", color = "#d1d5db";
            if (!answered && selected.includes(i)) { bg = "#2d1f6e"; border = "#7c3aed"; color = "#fff"; }
            if (answered && isCorrectAnswer) { bg = "#064e3b"; border = "#10b981"; color = "#6ee7b7"; }
            if (answered && isUserSelected && !isCorrectAnswer) { bg = "#450a0a"; border = "#ef4444"; color = "#fca5a5"; }
            return (
              <button key={i} onClick={() => toggleOption(i)} style={{ background: bg, border: `1.5px solid ${border}`, color, borderRadius: 10, padding: "11px 18px", textAlign: "left", cursor: answered ? "default" : "pointer", fontSize: 14, transition: "all 0.2s", fontFamily: "inherit" }}>
                <span style={{ opacity: 0.5, marginRight: 10 }}>{String.fromCharCode(65 + i)}.</span>{opt}
              </button>
            );
          })}
        </div>
      )}

      {isText && (
        <textarea value={textAnswer} onChange={e => setTextAnswer(e.target.value)} disabled={answered}
          placeholder="Type your answer here..." rows={3}
          style={{ width: "100%", background: "#1a1040", border: "1.5px solid #2d1f6e", borderRadius: 10, padding: "12px 16px", color: "#e5e7eb", fontSize: 14, resize: "vertical", fontFamily: "monospace", boxSizing: "border-box", outline: "none" }} />
      )}

      {answered && (
        <div style={{ background: correct ? "#064e3b" : "#450a0a", border: `1px solid ${correct ? "#10b981" : "#ef4444"}`, borderRadius: 10, padding: "14px 18px", marginBottom: 16 }}>
          <div style={{ fontWeight: 700, color: correct ? "#6ee7b7" : "#fca5a5", marginBottom: 6 }}>{correct ? "✓ Correct!" : "✗ Incorrect"}</div>
          <div style={{ fontSize: 13, color: "#d1d5db", lineHeight: 1.6 }}>{q.explanation}</div>
        </div>
      )}

      {hint && (
        <div style={{ background: "#1e1040", border: "1px solid #7c3aed55", borderRadius: 10, padding: "12px 16px", marginBottom: 16, fontSize: 13, color: "#c4b5fd", lineHeight: 1.6 }}>
          💡 {hint}
        </div>
      )}

      {loading && <Spinner />}

      <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
        {!answered && !hintUsed && !loading && (
          <button onClick={onHint} style={{ background: "transparent", border: "1px solid #4c1d95", color: "#a78bfa", padding: "9px 18px", borderRadius: 8, cursor: "pointer", fontSize: 13 }}>
            💡 Hint (-1pt)
          </button>
        )}
        {!answered && !loading && (
          <button onClick={submit} disabled={isText ? !textAnswer.trim() : selected.length === 0}
            style={{ background: "linear-gradient(135deg,#7c3aed,#4f46e5)", color: "#fff", border: "none", padding: "10px 28px", borderRadius: 8, cursor: "pointer", fontSize: 14, fontWeight: 600, opacity: (isText ? !textAnswer.trim() : selected.length === 0) ? 0.4 : 1 }}>
            Submit Answer
          </button>
        )}
      </div>
    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [screen, setScreen] = useState("login"); // login | home | quiz | summary
  const [user, setUser] = useState(null);
  const [nameInput, setNameInput] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loginLoading, setLoginLoading] = useState(false);

  // Config
  const [selectedTopic, setSelectedTopic] = useState(null);
  const [customTopic, setCustomTopic] = useState("");
  const [customValidating, setCustomValidating] = useState(false);
  const [customError, setCustomError] = useState("");
  const [questionCount, setQuestionCount] = useState(10);
  const [isEndless, setIsEndless] = useState(false);
  const [difficultyMode, setDifficultyMode] = useState("adaptive"); // "easy" | "medium" | "hard" | "adaptive"

  // Quiz state
  const [questions, setQuestions] = useState([]);
  const [qIndex, setQIndex] = useState(0);
  const [history, setHistory] = useState([]);
  const [sessionAnswers, setSessionAnswers] = useState([]);
  const [hint, setHint] = useState(null);
  const [hintUsed, setHintUsed] = useState(false);
  const [loading, setLoading] = useState(false);
  const [answered, setAnswered] = useState(false);
  const [lastCorrect, setLastCorrect] = useState(null);
  const [lastUserAnswer, setLastUserAnswer] = useState(null);
  const [streak, setStreak] = useState(0);
  const [score, setScore] = useState(0);
  const [generatingNext, setGeneratingNext] = useState(false);
  const [showStopConfirm, setShowStopConfirm] = useState(false);
  const [currentDifficulty, setCurrentDifficulty] = useState("easy");

  // Tracks question text fingerprints to prevent repeats within a session
  const askedFingerprintsRef = useRef(new Set());

  // ── Adaptive difficulty: returns next difficulty based on recent performance ──
  const getAdaptiveDifficulty = (answersHistory, forcedMode) => {
    if (forcedMode !== "adaptive") return forcedMode;
    if (answersHistory.length < 2) return "easy";
    const recent = answersHistory.slice(-5);
    const correctRate = recent.filter(a => a.correct).length / recent.length;
    if (correctRate >= 0.8) return "hard";
    if (correctRate >= 0.5) return "medium";
    return "easy";
  };

  // Summary
  const [summaryData, setSummaryData] = useState(null);

  const currentQ = questions[qIndex];
  const topic = selectedTopic;

  // ── Login ────────────────────────────────────────────────────────────────────
  const handleLogin = async () => {
    const n = nameInput.trim();
    if (!n) return;
    setLoginLoading(true);
    let u = await loadUser(n);
    if (!u) u = createNewUser(n);
    setUser(u);
    setLoginLoading(false);
    setScreen("home");
  };

  // ── Topic Selection ──────────────────────────────────────────────────────────
  const handleSelectTopic = (t) => { setSelectedTopic(t); setCustomTopic(""); setCustomError(""); };

  const handleStartCustom = async () => {
    if (!customTopic.trim()) return;
    setCustomValidating(true);
    const r = await validateCustomTopic(customTopic.trim());
    setCustomValidating(false);
    if (r.valid) { setSelectedTopic(customTopic.trim()); setCustomError(""); }
    else setCustomError(r.reason || "Not a CS topic.");
  };

  // ── Start Quiz ───────────────────────────────────────────────────────────────
  const startQuiz = async () => {
    setLoading(true);
    setQIndex(0);
    setHistory([]);
    setSessionAnswers([]);
    setScore(0);
    setStreak(0);
    setHint(null);
    setHintUsed(false);
    setAnswered(false);
    setLastCorrect(null);
    setLastUserAnswer(null);
    setShowStopConfirm(false);
    askedFingerprintsRef.current = new Set();

    const startDiff = difficultyMode === "adaptive" ? "easy" : difficultyMode;
    setCurrentDifficulty(startDiff);

    if (isEndless) {
      const firstQ = await generateAIQuestion(topic, null, startDiff, [], "", []);
      if (firstQ) askedFingerprintsRef.current.add(firstQ.question.toLowerCase().trim());
      setQuestions(firstQ ? [firstQ] : []);
      setLoading(false);
      setScreen("quiz");
      return;
    }

    // Fixed mode: pull static questions filtered by difficulty (or any if adaptive),
    // deduplicate, then fill remaining with AI
    const staticPool = DATASET[topic] ? DATASET[topic].filter(q =>
      difficultyMode === "adaptive" || q.difficulty === difficultyMode
    ) : [];
    const shuffledStatic = shuffle(staticPool).slice(0, Math.min(4, questionCount));
    shuffledStatic.forEach(q => askedFingerprintsRef.current.add(q.question.toLowerCase().trim()));

    const remaining = questionCount - shuffledStatic.length;
    const askedList = shuffledStatic.map(q => q.question);
    const aiQs = [];
    for (let i = 0; i < remaining; i++) {
      const diff = difficultyMode === "adaptive"
        ? (i < Math.floor(questionCount * 0.4) ? "easy" : i < Math.floor(questionCount * 0.75) ? "medium" : "hard")
        : difficultyMode;
      const q = await generateAIQuestion(topic, null, diff, [], "", [...askedList, ...aiQs.map(q => q.question)]);
      if (q) {
        aiQs.push(q);
        askedFingerprintsRef.current.add(q.question.toLowerCase().trim());
      }
    }
    const allQs = shuffle([...shuffledStatic, ...aiQs]).slice(0, questionCount);
    setQuestions(allQs);
    setLoading(false);
    setScreen("quiz");
  };

  // ── Answer Handling ──────────────────────────────────────────────────────────
  const handleAnswer = async (userAnswer) => {
    if (answered || !currentQ) return;
    setLoading(true);
    let correct = false;

    if (currentQ.type === "open_text") {
      const eval_ = await evaluateOpenText(currentQ.question, userAnswer, currentQ.answer, topic);
      correct = eval_.correct;
      // inject feedback into explanation
      currentQ._feedback = eval_.feedback;
      currentQ.explanation = eval_.feedback;
    } else if (currentQ.type === "mcq_multi") {
      const ua = [...userAnswer].sort();
      const ca = [...currentQ.answer].sort();
      correct = JSON.stringify(ua) === JSON.stringify(ca);
    } else {
      correct = userAnswer === currentQ.answer;
    }

    const pts = { easy: 10, medium: 20, hard: 30 }[currentQ.difficulty] || 10;
    const earned = correct ? (hintUsed ? pts - 1 : pts) : 0;
    const newStreak = correct ? streak + 1 : 0;
    setStreak(newStreak);
    setScore(s => s + earned);
    setLastCorrect(correct);
    setLastUserAnswer(userAnswer);
    setAnswered(true);
    setLoading(false);

    const entry = { question: currentQ.question, userAnswer: typeof userAnswer === "object" ? userAnswer.map(i => currentQ.options[i]).join(", ") : (currentQ.options ? currentQ.options[userAnswer] : userAnswer), correct, earned };
    const newHistory = [...history, entry];
    const newSessionAnswers = [...sessionAnswers, { ...currentQ, userAnswer, correct, earned }];
    setHistory(newHistory);
    setSessionAnswers(newSessionAnswers);

    // Update adaptive difficulty after every answer
    const nextDiff = getAdaptiveDifficulty(newSessionAnswers, difficultyMode);
    setCurrentDifficulty(nextDiff);
  };

  // ── Next Question ────────────────────────────────────────────────────────────
  const handleNext = async () => {
    const nextIndex = qIndex + 1;
    const diff = currentDifficulty;
    const askedList = Array.from(askedFingerprintsRef.current);

    // Endless mode: always AI-generate next question
    if (isEndless) {
      setGeneratingNext(true);
      const lastH = history[history.length - 1];
      const useAdaptive = Math.random() < 0.6 && history.length > 0;
      const q = await generateAIQuestion(
        topic, null, diff,
        useAdaptive ? history.slice(-3) : [],
        useAdaptive ? (lastH?.userAnswer || "") : "",
        askedList
      );
      if (q) {
        askedFingerprintsRef.current.add(q.question.toLowerCase().trim());
        setQuestions(prev => [...prev, q]);
      }
      setGeneratingNext(false);
      setQIndex(nextIndex);
      setHint(null);
      setHintUsed(false);
      setAnswered(false);
      setLastCorrect(null);
      setLastUserAnswer(null);
      return;
    }

    if (nextIndex >= questionCount) {
      await finishSession();
      return;
    }

    // Fixed mode: 40% chance to replace upcoming question with adaptive AI one
    const shouldAdapt = Math.random() < 0.4 && history.length > 0;
    if (shouldAdapt) {
      setGeneratingNext(true);
      const lastH = history[history.length - 1];
      const q = await generateAIQuestion(topic, null, diff, history.slice(-3), lastH?.userAnswer || "", askedList);
      if (q) {
        askedFingerprintsRef.current.add(q.question.toLowerCase().trim());
        setQuestions(prev => {
          const copy = [...prev];
          copy[nextIndex] = q;
          return copy;
        });
      }
      setGeneratingNext(false);
    }

    setQIndex(nextIndex);
    setHint(null);
    setHintUsed(false);
    setAnswered(false);
    setLastCorrect(null);
    setLastUserAnswer(null);
  };

  // ── Finish Session ───────────────────────────────────────────────────────────
  const finishSession = async (answersOverride) => {
    const answers = answersOverride || sessionAnswers;
    if (answers.length === 0) { setScreen("home"); return; }
    const maxPossible = answers.reduce((acc, q) => acc + ({ easy: 10, medium: 20, hard: 30 }[q.difficulty] || 10), 0);
    const accuracy = Math.round((answers.filter(q => q.correct).length / answers.length) * 100);
    const isPerfect = accuracy === 100;

    const subtopicMap = {};
    for (const q of answers) {
      if (!subtopicMap[q.subtopic]) subtopicMap[q.subtopic] = { correct: 0, total: 0 };
      subtopicMap[q.subtopic].total++;
      if (q.correct) subtopicMap[q.subtopic].correct++;
    }

    const updatedUser = { ...user };
    updatedUser.totalXP = (updatedUser.totalXP || 0) + score;
    updatedUser.totalSessions = (updatedUser.totalSessions || 0) + 1;
    if (isPerfect) updatedUser.perfectSessions = (updatedUser.perfectSessions || 0) + 1;
    updatedUser.bestStreak = Math.max(updatedUser.bestStreak || 0, streak);
    if (!updatedUser.topicsSet) updatedUser.topicsSet = [];
    if (!updatedUser.topicsSet.includes(topic)) { updatedUser.topicsSet.push(topic); }
    updatedUser.topicsExplored = updatedUser.topicsSet.length;
    if (!updatedUser.topicStats) updatedUser.topicStats = {};
    updatedUser.topicStats[topic] = { lastScore: score, lastAccuracy: accuracy };
    if (isEndless) {
      updatedUser.endlessMax = Math.max(updatedUser.endlessMax || 0, answers.length);
    }

    const newBadges = computeBadges(updatedUser);
    updatedUser.badges = [...(updatedUser.badges || []), ...newBadges];

    setUser(updatedUser);
    await saveUser(updatedUser);

    setSummaryData({ score, maxPossible, accuracy, subtopicMap, newBadges, isPerfect, totalQuestions: answers.length, wasEndless: isEndless });
    setScreen("summary");
  };

  // ── Hint ────────────────────────────────────────────────────────────────────
  const handleHint = async () => {
    setLoading(true);
    const h = await getHint(currentQ.question, topic);
    setHint(h);
    setHintUsed(true);
    setLoading(false);
  };

  // ─── Render ────────────────────────────────────────────────────────────────
  const baseStyle = { minHeight: "100vh", background: "#07041a", color: "#e5e7eb", fontFamily: "'Segoe UI', sans-serif", display: "flex", flexDirection: "column", alignItems: "center" };

  // LOGIN
  if (screen === "login") return (
    <div style={{ ...baseStyle, justifyContent: "center" }}>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}} @keyframes fadeUp{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}`}</style>
      <div style={{ textAlign: "center", animation: "fadeUp 0.6s ease", maxWidth: 400, width: "90%", padding: 20 }}>
        <div style={{ fontSize: 56, marginBottom: 12 }}>🧠</div>
        <h1 style={{ fontSize: 36, fontWeight: 800, background: "linear-gradient(135deg,#a78bfa,#60a5fa)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", marginBottom: 8 }}>QuizForge</h1>
        <p style={{ color: "#6b7280", marginBottom: 36, fontSize: 14 }}>AI-powered CS practice platform</p>
        <input value={nameInput} onChange={e => setNameInput(e.target.value)} onKeyDown={e => e.key === "Enter" && handleLogin()}
          placeholder="Enter your name to begin" style={{ width: "100%", padding: "14px 18px", background: "#0f0a2e", border: "1.5px solid #2d1f6e", borderRadius: 12, color: "#e5e7eb", fontSize: 16, outline: "none", boxSizing: "border-box", marginBottom: 14 }} />
        {loginError && <p style={{ color: "#ef4444", fontSize: 13, marginBottom: 10 }}>{loginError}</p>}
        <button onClick={handleLogin} disabled={!nameInput.trim() || loginLoading}
          style={{ width: "100%", padding: "14px", background: "linear-gradient(135deg,#7c3aed,#4f46e5)", border: "none", borderRadius: 12, color: "#fff", fontSize: 16, fontWeight: 700, cursor: "pointer", opacity: !nameInput.trim() ? 0.4 : 1 }}>
          {loginLoading ? "Loading..." : "Enter →"}
        </button>
      </div>
    </div>
  );

  // HOME
  if (screen === "home") return (
    <div style={{ ...baseStyle, padding: "40px 20px" }}>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}} @keyframes fadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}`}</style>
      <div style={{ width: "100%", maxWidth: 700, animation: "fadeUp 0.5s ease" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
          <div>
            <h2 style={{ fontSize: 24, fontWeight: 800, margin: 0 }}>Hey, {user.name} 👋</h2>
            <p style={{ color: "#6b7280", margin: "4px 0 0", fontSize: 13 }}>{user.totalSessions} sessions completed</p>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 13, color: "#a78bfa", fontWeight: 600 }}>Total XP: {user.totalXP}</div>
            {user.badges?.length > 0 && <div style={{ fontSize: 18 }}>{user.badges.map(bid => BADGES.find(b => b.id === bid)?.icon).join("")}</div>}
          </div>
        </div>

        <div style={{ marginBottom: 28 }}><XPBar xp={user.totalXP} /></div>

        <h3 style={{ fontSize: 14, fontWeight: 700, color: "#6b7280", letterSpacing: 1, textTransform: "uppercase", marginBottom: 14 }}>Choose a Topic</h3>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))", gap: 12, marginBottom: 20 }}>
          {TOPICS.map(t => (
            <button key={t} onClick={() => handleSelectTopic(t)}
              style={{ background: selectedTopic === t ? "#2d1f6e" : "#0f0a2e", border: `1.5px solid ${selectedTopic === t ? "#7c3aed" : "#1e1b4b"}`, borderRadius: 14, padding: "16px 14px", cursor: "pointer", textAlign: "left", transition: "all 0.2s" }}>
              <div style={{ fontSize: 26, marginBottom: 8 }}>{TOPIC_ICONS[t]}</div>
              <div style={{ fontSize: 13, fontWeight: 600, color: selectedTopic === t ? "#c4b5fd" : "#d1d5db" }}>{t}</div>
              {user.topicStats?.[t] && <div style={{ fontSize: 11, color: "#6b7280", marginTop: 4 }}>Last: {user.topicStats[t].lastAccuracy}%</div>}
            </button>
          ))}
        </div>

        <div style={{ background: "#0f0a2e", border: "1.5px solid #1e1b4b", borderRadius: 14, padding: "18px 20px", marginBottom: 20 }}>
          <p style={{ fontSize: 13, color: "#6b7280", margin: "0 0 10px" }}>Or enter a custom CS topic:</p>
          <div style={{ display: "flex", gap: 10 }}>
            <input value={customTopic} onChange={e => { setCustomTopic(e.target.value); setSelectedTopic(null); }}
              placeholder="e.g. Docker, GraphQL, Rust..." style={{ flex: 1, padding: "10px 14px", background: "#07041a", border: "1.5px solid #2d1f6e", borderRadius: 8, color: "#e5e7eb", fontSize: 14, outline: "none" }} />
            <button onClick={handleStartCustom} disabled={!customTopic.trim() || customValidating}
              style={{ padding: "10px 18px", background: "#2d1f6e", border: "none", borderRadius: 8, color: "#c4b5fd", cursor: "pointer", fontSize: 13, fontWeight: 600 }}>
              {customValidating ? "Checking..." : "Validate"}
            </button>
          </div>
          {customError && <p style={{ color: "#ef4444", fontSize: 12, marginTop: 8 }}>{customError}</p>}
          {selectedTopic && !TOPICS.includes(selectedTopic) && <p style={{ color: "#10b981", fontSize: 12, marginTop: 8 }}>✓ "{selectedTopic}" validated! Ready to start.</p>}
        </div>

        {selectedTopic && (
          <>
            {/* Mode selector */}
            <div style={{ background: "#0f0a2e", border: "1.5px solid #2d1f6e", borderRadius: 14, padding: "20px", marginBottom: 16 }}>
              <p style={{ fontSize: 13, color: "#6b7280", margin: "0 0 12px" }}>Choose mode:</p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
                <button onClick={() => setIsEndless(false)}
                  style={{ background: !isEndless ? "#1e1040" : "#0a0720", border: `1.5px solid ${!isEndless ? "#7c3aed" : "#1e1b4b"}`, borderRadius: 12, padding: "16px 14px", cursor: "pointer", textAlign: "left" }}>
                  <div style={{ fontSize: 22, marginBottom: 6 }}>🎯</div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: !isEndless ? "#c4b5fd" : "#6b7280" }}>Fixed Quiz</div>
                  <div style={{ fontSize: 11, color: "#6b7280", marginTop: 3 }}>Set number of questions</div>
                </button>
                <button onClick={() => setIsEndless(true)}
                  style={{ background: isEndless ? "#1e1040" : "#0a0720", border: `1.5px solid ${isEndless ? "#7c3aed" : "#1e1b4b"}`, borderRadius: 12, padding: "16px 14px", cursor: "pointer", textAlign: "left" }}>
                  <div style={{ fontSize: 22, marginBottom: 6 }}>♾️</div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: isEndless ? "#c4b5fd" : "#6b7280" }}>Endless Mode</div>
                  <div style={{ fontSize: 11, color: "#6b7280", marginTop: 3 }}>AI generates forever</div>
                </button>
              </div>
            </div>

            {/* Difficulty selector */}
            <div style={{ background: "#0f0a2e", border: "1.5px solid #2d1f6e", borderRadius: 14, padding: "20px", marginBottom: 16 }}>
              <p style={{ fontSize: 13, color: "#6b7280", margin: "0 0 12px" }}>Difficulty:</p>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {[
                  { key: "adaptive", label: "🧠 Adaptive", desc: "Adjusts to your performance" },
                  { key: "easy", label: "🟢 Easy", desc: "Fundamentals" },
                  { key: "medium", label: "🟡 Medium", desc: "Practical concepts" },
                  { key: "hard", label: "🔴 Hard", desc: "Advanced topics" },
                ].map(({ key, label, desc }) => (
                  <button key={key} onClick={() => setDifficultyMode(key)}
                    style={{ flex: "1 1 calc(50% - 4px)", background: difficultyMode === key ? "#1e1040" : "#0a0720", border: `1.5px solid ${difficultyMode === key ? "#7c3aed" : "#1e1b4b"}`, borderRadius: 10, padding: "12px 10px", cursor: "pointer", textAlign: "left" }}>
                    <div style={{ fontSize: 13, fontWeight: 700, color: difficultyMode === key ? "#c4b5fd" : "#6b7280" }}>{label}</div>
                    <div style={{ fontSize: 11, color: "#4b5563", marginTop: 2 }}>{desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Question count — only for fixed mode */}
            {!isEndless && (
              <div style={{ background: "#0f0a2e", border: "1.5px solid #2d1f6e", borderRadius: 14, padding: "20px", marginBottom: 20 }}>
                <p style={{ fontSize: 13, color: "#6b7280", margin: "0 0 12px" }}>How many questions?</p>
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
                  {[5, 10, 15, 20].map(n => (
                    <button key={n} onClick={() => setQuestionCount(n)}
                      style={{ padding: "9px 22px", background: questionCount === n ? "#7c3aed" : "#1a1040", border: `1.5px solid ${questionCount === n ? "#7c3aed" : "#2d1f6e"}`, borderRadius: 8, color: questionCount === n ? "#fff" : "#9ca3af", cursor: "pointer", fontWeight: 600, fontSize: 14 }}>
                      {n}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <button onClick={startQuiz} disabled={loading}
              style={{ width: "100%", padding: "16px", background: isEndless ? "linear-gradient(135deg,#7c3aed,#db2777)" : "linear-gradient(135deg,#7c3aed,#4f46e5)", border: "none", borderRadius: 14, color: "#fff", fontSize: 16, fontWeight: 700, cursor: "pointer" }}>
              {loading ? "Generating Questions..." : isEndless ? `Start Endless ${selectedTopic} ♾️` : `Start ${selectedTopic} Quiz →`}
            </button>
          </>
        )}
      </div>
    </div>
  );

  // QUIZ
  if (screen === "quiz") return (
    <div style={{ ...baseStyle, padding: "32px 20px" }}>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}} @keyframes fadeUp{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:translateY(0)}} @keyframes pulse{0%,100%{opacity:1}50%{opacity:0.6}}`}</style>
      <div style={{ width: "100%", maxWidth: 700 }}>
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 20 }}>{TOPIC_ICONS[topic] || "📚"}</span>
            <span style={{ fontWeight: 700, color: "#c4b5fd" }}>{topic}</span>
            {isEndless && (
              <span style={{ background: "#4c1d95", color: "#c4b5fd", fontSize: 10, fontWeight: 700, padding: "2px 8px", borderRadius: 99, letterSpacing: 1, animation: "pulse 2s infinite" }}>♾️ ENDLESS</span>
            )}
          </div>
          <div style={{ display: "flex", gap: 18, fontSize: 13, color: "#9ca3af", alignItems: "center" }}>
            {streak >= 2 && <span style={{ color: "#f59e0b" }}>🔥 {streak}</span>}
            {difficultyMode === "adaptive" && (
              <span style={{
                fontSize: 11, fontWeight: 700, padding: "2px 8px", borderRadius: 99, letterSpacing: 0.5,
                background: currentDifficulty === "hard" ? "#450a0a" : currentDifficulty === "medium" ? "#451a03" : "#052e16",
                color: currentDifficulty === "hard" ? "#fca5a5" : currentDifficulty === "medium" ? "#fcd34d" : "#6ee7b7",
                border: `1px solid ${currentDifficulty === "hard" ? "#ef4444" : currentDifficulty === "medium" ? "#f59e0b" : "#10b981"}`,
              }}>
                {currentDifficulty === "hard" ? "🔴" : currentDifficulty === "medium" ? "🟡" : "🟢"} {currentDifficulty}
              </span>
            )}
            <span>Q {qIndex + 1}{isEndless ? "" : `/${questionCount}`}</span>
            <span style={{ color: "#a78bfa" }}>{score} pts</span>
            {isEndless && answered && (
              <button onClick={() => setShowStopConfirm(true)}
                style={{ background: "#450a0a", border: "1px solid #ef4444", color: "#fca5a5", padding: "5px 12px", borderRadius: 8, cursor: "pointer", fontSize: 12, fontWeight: 600 }}>
                Stop ✕
              </button>
            )}
          </div>
        </div>

        {/* Progress bar — fixed mode only */}
        {!isEndless && (
          <div style={{ height: 4, background: "#1e1b4b", borderRadius: 99, marginBottom: 28 }}>
            <div style={{ width: `${((qIndex) / questionCount) * 100}%`, height: "100%", background: "linear-gradient(90deg,#7c3aed,#60a5fa)", borderRadius: 99, transition: "width 0.4s" }} />
          </div>
        )}

        {/* Endless progress bar — shows questions answered so far */}
        {isEndless && (
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 28 }}>
            <div style={{ flex: 1, height: 4, background: "#1e1b4b", borderRadius: 99, overflow: "hidden" }}>
              <div style={{ width: `${Math.min(100, (qIndex / 50) * 100)}%`, height: "100%", background: "linear-gradient(90deg,#7c3aed,#db2777)", borderRadius: 99, transition: "width 0.4s" }} />
            </div>
            <span style={{ fontSize: 11, color: "#6b7280", whiteSpace: "nowrap" }}>{qIndex} answered</span>
          </div>
        )}

        {generatingNext ? (
          <div style={{ textAlign: "center", padding: 40 }}><Spinner /><p style={{ color: "#6b7280", marginTop: 16, fontSize: 13 }}>Generating {isEndless ? "next" : "adaptive"} question...</p></div>
        ) : currentQ ? (
          <div style={{ animation: "fadeUp 0.3s ease" }}>
            <QuestionCard q={currentQ} topic={topic} onAnswer={handleAnswer} onHint={handleHint}
              hint={hint} hintUsed={hintUsed} loading={loading} answered={answered}
              userAnswer={lastUserAnswer} correct={lastCorrect} />
            {answered && (
              <div style={{ display: "flex", gap: 10, marginTop: 16 }}>
                <button onClick={handleNext} style={{ flex: 1, padding: "14px", background: isEndless ? "linear-gradient(135deg,#7c3aed,#db2777)" : "linear-gradient(135deg,#7c3aed,#4f46e5)", border: "none", borderRadius: 12, color: "#fff", fontSize: 15, fontWeight: 700, cursor: "pointer" }}>
                  {isEndless ? "Next Question ♾️" : (qIndex + 1 >= questionCount ? "See Results →" : "Next Question →")}
                </button>
                {isEndless && (
                  <button onClick={() => setShowStopConfirm(true)}
                    style={{ padding: "14px 20px", background: "#1a0a0a", border: "1.5px solid #7f1d1d", borderRadius: 12, color: "#fca5a5", fontSize: 14, fontWeight: 600, cursor: "pointer" }}>
                    Stop & Results
                  </button>
                )}
              </div>
            )}
          </div>
        ) : null}
      </div>

      {/* Stop confirmation modal */}
      {showStopConfirm && (
        <div style={{ position: "fixed", inset: 0, background: "#000000cc", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 100 }}>
          <div style={{ background: "#0f0a2e", border: "1.5px solid #2d1f6e", borderRadius: 20, padding: "32px", maxWidth: 380, width: "90%", textAlign: "center", boxShadow: "0 0 60px #7c3aed44" }}>
            <div style={{ fontSize: 40, marginBottom: 14 }}>🛑</div>
            <h3 style={{ fontSize: 20, fontWeight: 800, margin: "0 0 10px" }}>End Endless Mode?</h3>
            <p style={{ color: "#9ca3af", fontSize: 14, marginBottom: 8 }}>You've answered <strong style={{ color: "#c4b5fd" }}>{sessionAnswers.length} questions</strong> and earned <strong style={{ color: "#a78bfa" }}>{score} pts</strong>.</p>
            <p style={{ color: "#6b7280", fontSize: 13, marginBottom: 28 }}>Your progress will be saved and you'll see your results.</p>
            <div style={{ display: "flex", gap: 10 }}>
              <button onClick={() => setShowStopConfirm(false)}
                style={{ flex: 1, padding: "12px", background: "#1a1040", border: "1.5px solid #2d1f6e", borderRadius: 10, color: "#9ca3af", fontSize: 14, cursor: "pointer" }}>
                Keep Going ♾️
              </button>
              <button onClick={() => { setShowStopConfirm(false); finishSession(sessionAnswers); }}
                style={{ flex: 1, padding: "12px", background: "linear-gradient(135deg,#7c3aed,#db2777)", border: "none", borderRadius: 10, color: "#fff", fontSize: 14, fontWeight: 700, cursor: "pointer" }}>
                See Results →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  // SUMMARY
  if (screen === "summary" && summaryData) {
    const { score, maxPossible, accuracy, subtopicMap, newBadges, isPerfect, totalQuestions, wasEndless } = summaryData;
    const subtopics = Object.entries(subtopicMap);
    return (
      <div style={{ ...baseStyle, padding: "40px 20px" }}>
        <style>{`@keyframes spin{to{transform:rotate(360deg)}} @keyframes fadeUp{from{opacity:0;transform:translateY(16px)}to{opacity:1;transform:translateY(0)}}`}</style>
        <div style={{ width: "100%", maxWidth: 620, animation: "fadeUp 0.5s ease" }}>
          <div style={{ textAlign: "center", marginBottom: 36 }}>
            <div style={{ fontSize: 52, marginBottom: 10 }}>{wasEndless ? "♾️" : isPerfect ? "🏆" : accuracy >= 70 ? "🎉" : "📖"}</div>
            <h2 style={{ fontSize: 28, fontWeight: 800, margin: "0 0 6px" }}>{wasEndless ? "Endless Session Complete!" : "Session Complete!"}</h2>
            <p style={{ color: "#6b7280", fontSize: 14 }}>{topic} {wasEndless && <span style={{ color: "#c4b5fd" }}>· {totalQuestions} questions answered</span>}</p>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: wasEndless ? "repeat(4,1fr)" : "repeat(3,1fr)", gap: 12, marginBottom: 24 }}>
            {[
              ["Score", `${score}/${maxPossible}`, "#a78bfa"],
              ["Accuracy", `${accuracy}%`, accuracy >= 70 ? "#10b981" : "#f59e0b"],
              ["XP Earned", `+${score}`, "#60a5fa"],
              ...(wasEndless ? [["Questions", `${totalQuestions}`, "#db2777"]] : []),
            ].map(([label, val, color]) => (
              <div key={label} style={{ background: "#0f0a2e", border: "1px solid #1e1b4b", borderRadius: 14, padding: "20px 14px", textAlign: "center" }}>
                <div style={{ fontSize: 22, fontWeight: 800, color }}>{val}</div>
                <div style={{ fontSize: 12, color: "#6b7280", marginTop: 4 }}>{label}</div>
              </div>
            ))}
          </div>

          {subtopics.length > 0 && (
            <div style={{ background: "#0f0a2e", border: "1px solid #1e1b4b", borderRadius: 14, padding: "20px 24px", marginBottom: 20 }}>
              <h4 style={{ fontSize: 13, fontWeight: 700, color: "#6b7280", letterSpacing: 1, textTransform: "uppercase", marginBottom: 14 }}>Subtopic Breakdown</h4>
              {subtopics.map(([st, { correct, total }]) => {
                const pct = Math.round((correct / total) * 100);
                return (
                  <div key={st} style={{ marginBottom: 12 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, marginBottom: 5 }}>
                      <span style={{ color: "#d1d5db" }}>{st}</span>
                      <span style={{ color: pct >= 70 ? "#10b981" : "#f59e0b" }}>{correct}/{total}</span>
                    </div>
                    <div style={{ height: 5, background: "#1e1b4b", borderRadius: 99 }}>
                      <div style={{ width: `${pct}%`, height: "100%", background: pct >= 70 ? "#10b981" : "#f59e0b", borderRadius: 99 }} />
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {newBadges.length > 0 && (
            <div style={{ background: "#0f0a2e", border: "1px solid #2d1f6e", borderRadius: 14, padding: "18px 24px", marginBottom: 20 }}>
              <h4 style={{ fontSize: 13, fontWeight: 700, color: "#6b7280", letterSpacing: 1, textTransform: "uppercase", marginBottom: 12 }}>Badges Earned 🎖️</h4>
              <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
                {newBadges.map(bid => { const b = BADGES.find(x => x.id === bid); return b ? (
                  <div key={bid} style={{ display: "flex", alignItems: "center", gap: 8, background: "#1a1040", padding: "8px 14px", borderRadius: 99, border: "1px solid #4c1d95" }}>
                    <span style={{ fontSize: 18 }}>{b.icon}</span>
                    <span style={{ fontSize: 12, color: "#c4b5fd", fontWeight: 600 }}>{b.label}</span>
                  </div>
                ) : null; })}
              </div>
            </div>
          )}

          <div style={{ display: "flex", gap: 12 }}>
            <button onClick={() => { setIsEndless(wasEndless); startQuiz(); }}
              style={{ flex: 1, padding: "14px", background: "#1a1040", border: "1.5px solid #2d1f6e", borderRadius: 12, color: "#c4b5fd", fontSize: 14, fontWeight: 600, cursor: "pointer" }}>
              {wasEndless ? "Endless Again ♾️" : "Retry Topic"}
            </button>
            <button onClick={() => setScreen("home")} style={{ flex: 1, padding: "14px", background: "linear-gradient(135deg,#7c3aed,#4f46e5)", border: "none", borderRadius: 12, color: "#fff", fontSize: 14, fontWeight: 600, cursor: "pointer" }}>
              Change Topic →
            </button>
          </div>
        </div>
      </div>
    );
  }

  return null;
}
