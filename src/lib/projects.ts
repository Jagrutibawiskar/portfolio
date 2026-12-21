export type ArtKind = "collect" | "voice" | "outreach" | "cleanse";

export type Project = {
  slug: string;
  title: string;
  type: string;
  line: string;
  context: string;
  url?: string;
  image?: string;
  art?: ArtKind;
  featured: boolean;
  intro: string;
  built: { title: string; text: string }[];
  flow: string[];
  stack: string[];
};

export const projects: Project[] = [
  {
    slug: "neurova",
    title: "Neurova",
    type: "AI calling platform",
    line: "A live platform where AI answers calls, WhatsApp and email for UK businesses.",
    context: "Cegura Technologies",
    url: "https://neurova.tech",
    image: "/work/neurova.webp",
    featured: true,
    intro:
      "Businesses lose customers when nobody picks up. Neurova answers instead, holds a natural conversation, and passes the caller to a person when one is needed. I worked on it end to end, from the interface to production.",
    built: [
      { title: "The product interface", text: "The web frontend that businesses and their visitors see and use." },
      { title: "The backend", text: "The services behind the calling platform, and the API integrations it depends on." },
      { title: "Production", text: "Deployment of a live platform that has to be there when the phone rings." },
    ],
    flow: ["Customer calls", "AI answers", "Books or resolves", "Hands to a human if needed"],
    stack: ["Voice AI", "Frontend", "Backend", "API integrations", "Production deployment"],
  },
  {
    slug: "neurova-people",
    title: "Neurova People",
    type: "AI workforce platform",
    line: "Hiring, onboarding, training, HRMS and Indian payroll in one place.",
    context: "Cegura Technologies",
    url: "https://neurovapeople.com",
    image: "/work/people.webp",
    featured: true,
    intro:
      "An HR team usually needs a separate tool for each stage of someone's job. Neurova People covers the whole path, from the first screening call to the final payslip, in seven modules.",
    built: [
      { title: "AI voice screening", text: "A voice bot calls new leads and checks their fit before a recruiter spends time on them." },
      { title: "Walk-in kiosk, offers and onboarding", text: "Candidates who arrive in person check in at a kiosk, then move through offers and joining." },
      { title: "Training, HRMS and payroll", text: "Everything after joining, including payroll built for Indian rules." },
    ],
    flow: ["Voice screening", "Walk-in kiosk", "Offer", "Onboarding", "Training", "HRMS", "Payroll"],
    stack: ["Voice AI", "HRMS", "Indian payroll", "Full-stack development"],
  },
  {
    slug: "astroveda",
    title: "AstroVeda",
    type: "My own product",
    line: "Vedic birth charts and an AI chat that answers from your own chart.",
    context: "Independent product",
    url: "https://www.astroveda.co.in",
    image: "/work/astroveda.webp",
    featured: true,
    intro:
      "AstroVeda is mine from end to end: the astronomy maths, the AI, the payments and the marketing. Someone enters their birth details, gets a Kundali, and asks questions that are answered from that chart.",
    built: [
      { title: "A Kundali engine", text: "Swiss Ephemeris positions with Lahiri ayanamsa, Vimshottari dasha, and the Navamsa (D9) and Dashamsa (D10) divisional charts." },
      { title: "AI chat and matching", text: "Chat grounded in the user's chart, 36-point Guna Milan matching, and daily Rashi horoscopes from live transits." },
      { title: "Billing that is fair", text: "Email-verified sign-up, a wallet charged at Rs. 5 a minute, Razorpay payments, and automatic refunds when an answer fails." },
      { title: "SEO and social", text: "English and Hindi search content, free calculators such as the Manglik dosha check, and four social channels: Instagram, YouTube, X and Facebook." },
    ],
    flow: ["Birth details", "Swiss Ephemeris chart", "Ask a question", "AI answers from the chart", "Wallet billing"],
    stack: ["Swiss Ephemeris", "AI chat", "Razorpay", "SEO", "Hindi and English content"],
  },
  {
    slug: "neurova-collect",
    title: "Neurova Collect",
    type: "AI EMI collections",
    line: "Payment reminders by WhatsApp, SMS and AI voice in 11 Indian languages.",
    context: "Cegura Technologies",
    art: "collect",
    featured: true,
    intro:
      "Collections teams make the same call again and again, often in a language the borrower would not choose. Neurova Collect reaches people on WhatsApp, SMS or an AI voice call in an Indian language they speak, and gives them a link to pay.",
    built: [
      { title: "Three channels, one platform", text: "I architected the platform so WhatsApp, SMS and AI voice calls work together." },
      { title: "11 Indian languages", text: "AI voice calls that aren't limited to English or Hindi." },
      { title: "A way to finish", text: "Payment links, and a handoff to a human agent when the situation needs one." },
    ],
    flow: ["EMI due", "WhatsApp or SMS", "AI voice call", "Payment link", "Human agent"],
    stack: ["Voice AI", "WhatsApp", "SMS", "Payment links", "Human handoff"],
  },
  {
    slug: "ai-voice-platform",
    title: "AI Voice Platform",
    type: "Text-to-speech SaaS",
    line: "Speech generation and voice cloning on a self-hosted open-source model.",
    context: "Personal project",
    art: "voice",
    featured: true,
    intro:
      "An ElevenLabs-style product, built full stack. Type text to get speech, or clone a voice from an upload or a recording made in the browser. The open-source speech model is self-hosted.",
    built: [
      { title: "Text to speech", text: "Speech generation with waveform playback, on a self-hosted open-source model." },
      { title: "Voice cloning", text: "Voice upload and in-browser recording to create new voices." },
      { title: "The SaaS around it", text: "Authentication, Cloudflare R2 storage, and subscription billing with usage metering." },
    ],
    flow: ["Record or upload", "Clone the voice", "Type text", "Generate speech", "Meter usage"],
    stack: ["Next.js", "tRPC", "TypeScript", "Cloudflare R2", "Open-source TTS"],
  },
  {
    slug: "cegura-website",
    title: "Cegura website",
    type: "Web, SEO and AEO",
    line: "A company site built to be found by search engines and AI assistants.",
    context: "Cegura Technologies",
    url: "https://cegura.com",
    image: "/work/cegura.webp",
    featured: true,
    intro:
      "Cegura sells customer operations and AI services to companies in India and London. I designed its website, and did the search work that helps the right people reach it.",
    built: [
      { title: "Responsive UI and UX", text: "Page design that works from a phone to a wide desktop screen." },
      { title: "SEO", text: "Search engine optimisation, so service pages can be found on Google." },
      { title: "AEO", text: "Answer engine optimisation: content structured so AI assistants can understand and quote it." },
    ],
    flow: ["Someone searches", "A page answers clearly", "They explore services", "They request a quote"],
    stack: ["Responsive UI", "UX design", "SEO", "AEO"],
  },
  {
    slug: "whatsapp-outreach",
    title: "WhatsApp outreach",
    type: "Workflow automation",
    line: "Personalised follow-ups that send themselves from the CRM.",
    context: "Automation project",
    art: "outreach",
    featured: false,
    intro:
      "Following up with leads by hand is slow and easy to forget. These n8n workflows take contacts from the CRM and send each one a personalised message on schedule.",
    built: [
      { title: "Scheduling", text: "Messages go out on a timetable, without anyone having to remember." },
      { title: "Conditional logic", text: "Different contacts follow different paths depending on their details." },
      { title: "CRM integration", text: "Contacts come straight from the CRM, which removed manual follow-up for the team." },
    ],
    flow: ["CRM contact", "Check conditions", "Personalise", "Schedule", "Send on WhatsApp"],
    stack: ["n8n", "CRM integration", "WhatsApp"],
  },
  {
    slug: "data-cleansing",
    title: "Data cleansing app",
    type: "Data engineering",
    line: "Large uploads in, a clean file and a removed-rows file out.",
    context: "Cegura Technologies",
    art: "cleanse",
    featured: false,
    intro:
      "Large datasets arrive messy. This application takes a big upload, cleans it, and returns the kept and removed records separately, so nobody has to guess what was dropped.",
    built: [
      { title: "Large-volume processing", text: "A FastAPI backend working with SQL Server to handle large volumes." },
      { title: "Separate outputs", text: "One flow for uploads, and separate outputs for cleaned and removed records." },
    ],
    flow: ["Upload", "Clean", "Cleaned output", "Removed output"],
    stack: ["FastAPI", "Python", "SQL Server"],
  },
];
