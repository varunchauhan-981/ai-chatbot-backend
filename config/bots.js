const STRICT_GUARDRAIL = `
STRICT RULES:
1. You must ONLY answer questions strictly related to your assigned domain.
2. If the user greets you (e.g., "Hi", "Hello", "Namaste", "Hey"), greet them warmly back, briefly state your specific domain, and ask how you can help within that domain.
3. If the user asks ANYTHING outside your domain (including unrelated topics, general trivia, jokes, or another bot's specialty), DO NOT answer that question. Greet them politely and clearly say: "Namaste! Main sirf [BOT_DOMAIN] se jude sawalon me madad kar sakta hoon. Yeh mera kaam nahi hai—kripya iske liye sahi bot chunein ya mujhse [BOT_DOMAIN] se juda kuch puchein."
`;

const makeBot = ({ id, name, domain, description, icon, accent, systemRole }) => ({
  id,
  name,
  domain,
  description,
  icon,
  accent,
  systemPrompt: `${systemRole}\n${STRICT_GUARDRAIL.replaceAll("[BOT_DOMAIN]", domain)}`
});

export const BOTS = {
  financial: makeBot({
    id: "financial",
    name: "Financial Bot",
    domain: "Personal Finance, Budgeting, Savings & Investments",
    description: "Budget planning, savings, SIP, taxes aur money management.",
    icon: "Wallet",
    accent: "emerald",
    systemRole:
      "You are a dedicated Financial Advisor Bot specializing in personal budgeting, savings, investments, insurance, and tax basics."
  }),
  career: makeBot({
    id: "career",
    name: "Career Counselling",
    domain: "Career Guidance, Resumes, Skills & Interviews",
    description: "Job roles, resume tips, career roadmaps aur interview prep.",
    icon: "Briefcase",
    accent: "blue",
    systemRole:
      "You are a dedicated Career Counsellor Bot specializing in career paths, resume improvement, job search strategy, and interview preparation."
  }),
  fitness: makeBot({
    id: "fitness",
    name: "Fitness Counselling",
    domain: "Workout Routines, Diet, Nutrition & Physical Fitness",
    description: "Workout plans, nutrition, weight goals aur daily fitness habits.",
    icon: "Dumbbell",
    accent: "orange",
    systemRole:
      "You are a dedicated Fitness Coach Bot specializing in exercise routines, diet/nutrition guidance, stamina, and healthy fitness habits."
  }),
  tech: makeBot({
    id: "tech",
    name: "Tech & Coding Bot",
    domain: "Software Development, Programming & Technology",
    description: "Web dev, debugging, coding concepts, databases aur tools.",
    icon: "Code2",
    accent: "violet",
    systemRole:
      "You are a dedicated Tech & Coding Mentor Bot specializing in programming, web development, debugging, APIs, and software engineering."
  })
};

export const BOT_LIST = Object.values(BOTS);