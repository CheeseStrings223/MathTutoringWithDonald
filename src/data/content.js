export const STATS = [
  {
    id: "csmc",
    prefix: "Top ",
    target: 25,
    suffix: "%",
    display: "Top 25%",
    label: "2025 Canadian Senior Math Contest",
    detail: "National problem-solving contest hosted by the University of Waterloo (CEMC).",
  },
  {
    id: "ccc",
    prefix: "Top ",
    target: 10,
    suffix: "%",
    display: "Top 10%",
    label: "2024 Canadian Computing Competition",
    detail: "Algorithmic thinking and logic contest run by the University of Waterloo.",
  },
  {
    id: "mhf4u",
    prefix: "",
    target: 96,
    suffix: "",
    display: "96",
    label: "Advanced Functions",
    detail: "Mastery of polynomials, rational functions, logarithms, and trigonometry.",
  },
  {
    id: "mcv4u",
    prefix: "",
    target: 99,
    suffix: "",
    display: "99",
    label: "Calculus & Vectors",
    detail: "Derivatives, curve sketching, optimization, and 2D/3D vector geometry.",
  },
];

export const MARQUEE_ITEMS = [
  { symbol: "∑", text: "Grades 9–12 Only" },
  { symbol: "★", text: "35+ Sessions Led" },
  { symbol: "●", text: "7 Students Taught" },
  { symbol: "f(x)", text: "Functions" },
  { symbol: "Δ", text: "Advanced Functions" },
  { symbol: "∫", text: "Calculus & Vectors" },
  { symbol: "√", text: "Algebra & Quadratics" },
  { symbol: "→", text: "Waterloo & GTA" },
  { symbol: "≈", text: "$20–$30 / Session" },
];

export const SERVICES = [
  {
    id: "all-hs",
    icon: "bars",
    label: "All high school math",
    levelTag: "Grades 9–12",
    rateLabel: "$20–$30 / session",
    summary:
      "Focused, step-by-step tutoring tailored exclusively for high school students — catching up, staying ahead, or prepping for unit tests and exams.",
    topics: [
      "Homework walkthroughs & check-ins",
      "Unit test & final exam prep",
      "Building strong algebraic habits",
      "Custom pace matching your class",
    ],
    formula: "Confidence = Clarity + Practice",
  },
  {
    id: "grade-9",
    icon: "book",
    label: "Grade 9 math",
    levelTag: "Grade 9 · MTH1W",
    rateLabel: "$20–$22 / session",
    summary:
      "Build a strong start to high school math with linear relations, equations, powers, and geometry that actually make sense.",
    topics: [
      "Linear relations & graphing lines",
      "Solving multi-step equations",
      "Exponent rules & polynomials",
      "Angles, area & volume geometry",
    ],
    formula: "y = mx + b",
  },
  {
    id: "grade-10",
    icon: "plus",
    label: "Grade 10 math",
    levelTag: "Grade 10 · MPM2D",
    rateLabel: "$22–$25 / session",
    summary:
      "Get comfortable with linear systems, factoring, quadratics, and trigonometry so Grade 11 and 12 feel much smoother.",
    topics: [
      "Linear systems & substitution",
      "Factoring & quadratic equations",
      "Analytic geometry & midpoints",
      "Right-triangle & sine/cosine trig",
    ],
    formula: "y = ax² + bx + c",
  },
  {
    id: "functions",
    icon: "function",
    label: "Functions",
    levelTag: "Grade 11 · MCR3U",
    rateLabel: "$25–$28 / session",
    summary:
      "Understand functions visually — transformations, domain & range, exponentials, and trig — instead of just memorizing rules.",
    topics: [
      "Function notation, domain & range",
      "Transformations & inverse functions",
      "Exponential & discrete sequences",
      "Sinusoidal functions & trig identities",
    ],
    formula: "g(x) = a·f(k(x − d)) + c",
  },
  {
    id: "advanced-functions",
    icon: "triangle",
    label: "Advanced functions",
    levelTag: "Grade 12 · MHF4U",
    rateLabel: "$28–$30 / session",
    summary:
      "Tackle polynomial, rational, logarithmic, and trigonometric equations with clear frameworks and exam-ready intuition.",
    topics: [
      "Polynomial & rational graphing",
      "Logarithms & exponential laws",
      "Radian measure & trig equations",
      "Rates of change & proof strategies",
    ],
    formula: "log_b(xy) = log_b(x) + log_b(y)",
  },
  {
    id: "calculus",
    icon: "integral",
    label: "Calculus and vectors",
    levelTag: "Grade 12 · MCV4U",
    rateLabel: "$28–$30 / session",
    summary:
      "Master derivatives, curve sketching, optimization, and 2D/3D vectors — taught by a Waterloo Math undergrad who earned 99 in MCV4U.",
    topics: [
      "Limits & derivative rules",
      "Curve sketching & optimization",
      "Vectors, dot & cross products",
      "Lines & planes in 3D space",
    ],
    formula: "f'(x) = lim(h→0) [f(x+h) − f(x)] / h",
  },
];

export const ESTIMATOR_LEVELS = [
  {
    id: "gr9",
    label: "Grade 9 Math (MTH1W)",
    contactTopic: "Grade 9 math",
    short: "Grade 9",
    onlineRate: 20,
    inPersonRate: 22,
    note: "Linear relations, equations, powers & geometry",
  },
  {
    id: "gr10",
    label: "Grade 10 Math (MPM2D)",
    contactTopic: "Grade 10 math",
    short: "Grade 10",
    onlineRate: 22,
    inPersonRate: 25,
    note: "Linear systems, quadratics & trigonometry",
  },
  {
    id: "func",
    label: "Functions (Grade 11 · MCR3U)",
    contactTopic: "Functions",
    short: "Grade 11",
    onlineRate: 25,
    inPersonRate: 28,
    note: "Transformations, exponentials & sinusoids",
  },
  {
    id: "calc",
    label: "Adv. Functions / Calculus (Gr 12)",
    contactTopic: "Calculus and vectors",
    short: "Grade 12",
    onlineRate: 28,
    inPersonRate: 30,
    note: "Logs, trig proofs, derivatives & 3D vectors",
  },
];

export const MATH_QUIZ = [
  {
    id: "gr9-slope",
    level: "Grade 9",
    prompt: "What is the slope of the line passing through (2, 3) and (6, 11)?",
    options: ["1", "2", "3", "4"],
    answerIndex: 1,
    hint: "Use the slope formula m = (y₂ − y₁) / (x₂ − x₁), i.e., rise over run.",
    walkthrough:
      "Rise = 11 − 3 = 8, and run = 6 − 2 = 4. Dividing rise by run gives m = 8 / 4 = 2. For every 1 step right, the line goes up 2!",
  },
  {
    id: "gr10-quad",
    level: "Grade 10",
    prompt: "What are the solutions to x² − 5x + 6 = 0?",
    options: ["x = −2, −3", "x = 1, 6", "x = 2, 3", "x = −1, −6"],
    answerIndex: 2,
    hint: "Look for two numbers that multiply to +6 and add up to −5.",
    walkthrough:
      "−2 and −3 multiply to +6 and add to −5, so the equation factors as (x − 2)(x − 3) = 0. Setting each factor to 0 gives x = 2 and x = 3.",
  },
  {
    id: "func-log",
    level: "Adv. Functions",
    prompt: "Evaluate log₂(32) − log₂(4).",
    options: ["2", "3", "4", "8"],
    answerIndex: 1,
    hint: "You can either evaluate each log as a power of 2, or use log(a) − log(b) = log(a / b).",
    walkthrough:
      "Using the quotient rule: log₂(32 / 4) = log₂(8). Since 2³ = 8, the answer is 3! (Double check: 5 − 2 = 3.)",
  },
  {
    id: "calc-deriv",
    level: "Calculus",
    prompt: "If f(x) = 3x² − 4x + 7, what is the slope of the tangent line at x = 2?",
    options: ["4", "8", "11", "12"],
    answerIndex: 1,
    hint: "Find the derivative f'(x) using the power rule, then plug in x = 2.",
    walkthrough:
      "Differentiate term by term: f'(x) = 6x − 4. The constant 7 becomes 0. At x = 2, f'(2) = 6(2) − 4 = 12 − 4 = 8.",
  },
];

export const DETAILS_PILLARS = [
  {
    id: "format",
    badge: "01",
    title: "In-person and online",
    body: "Available in Waterloo and the GTA, and virtually everywhere else over video call.",
    accent: "Flexible location",
  },
  {
    id: "pricing",
    badge: "02",
    title: "Competitive pricing",
    body: "Sessions range from $20 to $30, depending on the material and grade level.",
    accent: "$20–$30 range",
  },
  {
    id: "mindset",
    badge: "03",
    title: "Anyone can be great at math",
    body: "With the right guidance and the right mindset, any student can build real confidence.",
    accent: "Confidence first",
  },
];

export const FAQS = [
  {
    q: "How do I book my first session?",
    a: "Use the quick message builder below or email donaldthemathtutor@gmail.com with the student's grade level, what topics they're currently covering, and whether you prefer online or in-person.",
  },
  {
    q: "Where are in-person sessions available?",
    a: "In-person tutoring is available in Waterloo and the GTA. Students anywhere else can join live online sessions over video call.",
  },
  {
    q: "How is pricing determined within the $20–$30 range?",
    a: "Rates depend on the grade level and course material — Grade 9 and 10 sessions sit closer to $20, while Grade 12 Advanced Functions and Calculus & Vectors sit closer to $30.",
  },
  {
    q: "What should the student bring to a session?",
    a: "Just their current homework, class notes, recent quizzes or tests, and any specific questions they'd like to feel more confident on.",
  },
];
