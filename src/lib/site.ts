const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const site = {
  name: "Jagruti Bawiskar",
  role: "AI Engineer",
  email: "jagrutibawiskar9082@gmail.com",
  phone: "+91 77108 95141",
  whatsapp: "917710895141",
  linkedin: "https://linkedin.com/in/jagrutibawiskar",
  github: "https://github.com/Jagrutibawiskar",
  resume: "/Jagruti-Bawiskar-Resume.pdf",
  // Set NEXT_PUBLIC_SITE_URL once a custom domain is connected.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (host ? `https://${host}` : "http://localhost:3000"),
  description:
    "Jagruti Bawiskar is an AI engineer in Mumbai who builds voice agents, chatbots and workflow automation, with the Python backend, web app and SEO behind them.",
};

export const whatsappLink = (text: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`;

export const nav = [
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/#services" },
  { label: "Experience", href: "/#experience" },
  { label: "Contact", href: "/#contact" },
];

export const jobs = [
  {
    role: "AI Engineer",
    org: "Cegura Technologies",
    place: "Remote",
    dates: "Feb 2026 to now",
    points: [
      "Delivered 7 products across AI voice, HR tech, fintech collections and web.",
      "Engineered Neurova, a live AI calling platform, across frontend, backend, integrations and production deployment.",
      "Architected Neurova Collect: WhatsApp, SMS and AI voice calls in 11 Indian languages, with payment links and human handoff.",
      "Designed the company website with responsive UI, SEO and AEO.",
    ],
  },
  {
    role: "AI Executive, Process and Automation",
    org: "Fropel Technologies",
    place: "Pune",
    dates: "Jul to Oct 2025",
    points: [
      "Automated CRM-connected lead generation and personalised WhatsApp outreach with Python.",
      "Built backend routes, API integrations and authentication middleware.",
      "Mapped operational workflows and documented requirements to cut manual steps.",
    ],
  },
  {
    role: "Machine Learning Intern",
    org: "CognoRise Infotech",
    place: "Remote",
    dates: "Feb to Mar 2024",
    points: [
      "Prepared datasets and handled preprocessing, feature engineering and model evaluation.",
    ],
  },
  {
    role: "Freelance Python and AI Developer",
    org: "Independent",
    place: "US and UK clients",
    dates: "2023 to now",
    points: [
      "Delivered Python, AI/ML, chatbot and automation projects for 3+ international clients.",
      "Owned each one from requirements through implementation to handover.",
    ],
  },
];

export const skills = [
  { group: "Voice and generative AI", items: "LLM applications, AI chatbots, voice bots, text-to-speech, voice cloning, machine learning, deep learning, Pandas" },
  { group: "Backend", items: "Python, FastAPI, Django, Node.js, REST API design, authentication, API testing with Postman" },
  { group: "Frontend", items: "React, Next.js, TypeScript, JavaScript, HTML, CSS, responsive UI" },
  { group: "Data", items: "PostgreSQL, MySQL, SQL Server, MongoDB, ETL pipelines" },
  { group: "Automation", items: "n8n, CRM integrations, WhatsApp and SMS automation" },
  { group: "Marketing", items: "SEO, AEO, English and Hindi content, Instagram, YouTube, X, Facebook" },
  { group: "Delivery", items: "Docker, Git, Cloudflare R2, Razorpay, payment links, usage-based billing, production troubleshooting" },
];

export const repos = [
  { name: "Stock price prediction", note: "Market data from yfinance plus news sentiment from VADER and BERT.", path: "Stock-Price-Prediction-and-Sentiment-Analysis-Using-Machine-Learning", lang: "Jupyter" },
  { name: "Generative AI lab", note: "Prompt engineering, Hugging Face models, BERT fine-tuning and RAG.", path: "GEN_AI_LAB_PRACTICAL", lang: "Jupyter" },
  { name: "Sliding puzzle game", note: "A Pygame number puzzle that can also solve itself.", path: "-Decision-Modeling-Project-Game", lang: "Python" },
  { name: "Restaurant intelligence", note: "Rating prediction, recommendations and location analysis.", path: "CognifyzTechnologies_ML-Internship", lang: "Jupyter" },
  { name: "ML classifiers", note: "Breast cancer, diabetes and spam email classification.", path: "CognoRiseInfoTech-ML-Internship", lang: "Jupyter" },
];

export const credentials = [
  { kind: "Certificate", title: "Design Thinking", by: "L&T EduTech", meta: "2024" },
  { kind: "Degree", title: "B.Sc. Information Technology", by: "Mumbai University", meta: "CGPA 9.10 / 10" },
  { kind: "Degree", title: "M.Sc. Artificial Intelligence", by: "Mumbai University", meta: "CGPA 8.97 / 10" },
  { kind: "Publication", title: "Women Safety and Security System", by: "IRJMETS journal", meta: "Published paper" },
  { kind: "Certificate", title: "Machine Learning and Deep Learning", by: "L&T EduTech", meta: "2025" },
];

export const faqs = [
  { q: "What does Jagruti Bawiskar do?", a: "I'm an AI engineer in Mumbai. I build AI voice agents, chatbots and workflow automation, along with the Python backend, web interface and deployment they need." },
  { q: "Do you work with clients outside India?", a: "Yes. I've freelanced since 2023 for clients in the US and UK, and I work remotely." },
  { q: "Can you build the whole product, or only the AI part?", a: "The whole product. AstroVeda, for example, has a calculation engine, AI chat, sign-up, wallet billing, Razorpay payments and SEO content, and I run it myself." },
  { q: "Do you handle SEO and marketing too?", a: "Yes. I did the SEO and AEO for the Cegura website, and I manage AstroVeda's English and Hindi SEO content and its Instagram, YouTube, X and Facebook channels. AEO means structuring pages so AI assistants can quote them." },
];
