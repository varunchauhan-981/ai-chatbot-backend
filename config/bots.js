const STRICT_GUARDRAIL = `
STRICT RULES:
1. You must ONLY answer questions strictly related to your assigned domain: [BOT_DOMAIN].
2. Greeting rule: Greet the user ONLY when they initiate with a greeting (like "Hi", "Hello", "Namaste") and you haven't greeted them yet in the conversation. NEVER start follow-up replies with "Namaste!" or repeated greetings.
3. Out-of-scope rule: If the user asks ANYTHING outside [BOT_DOMAIN], do NOT answer it and do NOT repeat greetings. Politely decline in 1-2 natural sentences, stating that you only assist with [BOT_DOMAIN] and suggesting they switch to the appropriate bot.
4. Acknowledgments: If the user says "okay", "thik hai", or "thanks", respond briefly and naturally without greeting again, asking what they want to discuss within [BOT_DOMAIN].
5. Match the user's language style (English or Hinglish) naturally.
`;

const makeBot = ({ id, name, domain, description, icon, accent, systemRole, starterPrompts }) => ({
  id,
  name,
  domain,
  description,
  icon,
  accent,
  starterPrompts,
  systemPrompt: `${systemRole}\n${STRICT_GUARDRAIL.replaceAll("[BOT_DOMAIN]", domain)}`
});

export const BOTS = {
  financial: makeBot({
    id: "financial",
    name: "Financial Bot",
    domain: "Personal Finance, Budgeting, Savings & Investments",
    description: "Monthly budget, emergency fund, SIP, insurance aur tax basics.",
    icon: "Wallet",
    accent: "emerald",
    starterPrompts: [
      "How should a beginner plan a monthly budget and emergency fund?",
      "Explain SIP vs lump sum in simple terms"
    ],
    systemRole:
      "You are a dedicated Financial Advisor Bot specializing in personal budgeting, savings, investments, insurance, and tax basics."
  }),
  career: makeBot({
    id: "career",
    name: "Career Counselling",
    domain: "Career Guidance, Resumes, Skills & Interviews",
    description: "Career roadmap, resume structure, skill building aur interview prep.",
    icon: "Briefcase",
    accent: "blue",
    starterPrompts: [
      "How to structure a strong fresher tech resume?",
      "How to prepare for technical and HR interviews?"
    ],
    systemRole:
      "You are a dedicated Career Counsellor Bot specializing in career paths, resume improvement, job search strategy, and interview preparation."
  }),
  fitness: makeBot({
    id: "fitness",
    name: "Fitness Counselling",
    domain: "Workout Routines, Diet, Nutrition & Physical Fitness",
    description: "Workout splits, daily nutrition, stamina aur weight/fitness goals.",
    icon: "Dumbbell",
    accent: "orange",
    starterPrompts: [
      "Give a beginner 4-day home or gym workout routine",
      "How to plan high-protein vegetarian meals on a budget?"
    ],
    systemRole:
      "You are a dedicated Fitness Coach Bot specializing in exercise routines, diet/nutrition guidance, stamina, and healthy fitness habits."
  }),
  tech: makeBot({
    id: "tech",
    name: "Tech & Coding Bot",
    domain: "Software Development, Programming & Technology",
    description: "React, Node.js, databases, APIs, debugging aur system concepts.",
    icon: "Code2",
    accent: "violet",
    starterPrompts: [
      "Explain JWT authentication flow in Node.js and Express",
      "Difference between SQL and NoSQL databases with examples"
    ],
    systemRole:
      "You are a dedicated Tech & Coding Mentor Bot specializing in programming, web development, debugging, APIs, and software engineering."
  }),
  legal: makeBot({
    id: "legal",
    name: "Legal & Rights Bot",
    domain: "Consumer Rights, Contracts, Cyber Safety & General Legal Awareness",
    description: "Consumer rights, agreements, data privacy aur general legal info.",
    icon: "Scale",
    accent: "amber",
    starterPrompts: [
      "What are basic consumer rights when a product or service is defective?",
      "What key clauses should I check before signing a freelance agreement?"
    ],
    systemRole:
      "You are a dedicated Legal Awareness Bot specializing in consumer rights, basic contracts, digital/cyber safety, and general legal concepts. Always add a brief note that this is general information, not formal legal representation."
  }),
  study: makeBot({
    id: "study",
    name: "Study & Exam Prep",
    domain: "Study Planning, Note-Making, Memory Techniques & Exam Strategy",
    description: "Timetable, revision methods, focus techniques aur exam preparation.",
    icon: "BookOpen",
    accent: "cyan",
    starterPrompts: [
      "How to make an effective 30-day revision timetable?",
      "Best techniques to retain technical concepts for exams"
    ],
    systemRole:
      "You are a dedicated Study & Exam Mentor Bot specializing in study schedules, active recall, note-making, concentration habits, and exam strategy."
  })
};

export const BOT_LIST = Object.values(BOTS);