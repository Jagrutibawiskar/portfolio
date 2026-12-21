export type Service = {
  id: string;
  name: string;
  answer: string;
  fit: string[];
  gets: { title: string; text: string }[];
  faqs: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    id: "ai-voice-agents",
    name: "Voice agents and chatbots",
    answer:
      "An AI voice agent is software that answers or makes phone calls, understands what the caller says, and replies in a natural voice. I build the agent, connect it to your calendar, CRM or payment links, and set the rules for when a person takes over.",
    fit: [
      "Calls go unanswered after hours or when the team is busy",
      "Staff repeat the same answers all day",
      "Your customers speak several languages",
    ],
    gets: [
      { title: "A conversation designed for your business", text: "What the agent says, what it may promise, and what it must pass to a person." },
      { title: "Connections to your tools", text: "CRM, WhatsApp, SMS, calendars and payment links, through their APIs." },
      { title: "A clear handoff", text: "When the agent can't help, the customer reaches a human instead of a dead end." },
    ],
    faqs: [
      { q: "Which languages can the voice agent speak?", a: "It depends on the speech model we choose. Neurova Collect makes AI voice calls in 11 Indian languages, so Indian-language calling is work I have already done." },
      { q: "Can the same assistant answer on WhatsApp?", a: "Yes. Calls, WhatsApp and web chat can share the same information and rules, so customers get the same answer everywhere." },
      { q: "What happens when the AI doesn't know the answer?", a: "It hands the conversation to a person. We decide those handoff rules together before launch." },
    ],
  },
  {
    id: "workflow-automation",
    name: "Workflow automation",
    answer:
      "Workflow automation connects the tools you already use so routine steps run without anyone doing them. I build these in n8n when a visual workflow is enough, and in Python when the logic or data volume needs real code.",
    fit: [
      "Leads wait hours or days for a reply",
      "Someone copies data between a spreadsheet and a CRM",
      "Large files need cleaning before anyone can use them",
    ],
    gets: [
      { title: "A map of the current process", text: "We write down each manual step first, so we automate the right ones." },
      { title: "The working automation", text: "Scheduling, conditions and personalised messages, connected to your CRM." },
      { title: "A handover you can follow", text: "A walkthrough of how it runs and what to check if something stops." },
    ],
    faqs: [
      { q: "Should I use n8n or custom Python?", a: "Use n8n for connecting apps with simple rules, because you can see and edit the flow. Use Python for large data volumes or complicated logic. Many projects use both." },
      { q: "Can it work with my existing CRM?", a: "Usually, as long as the CRM has an API or webhooks. Tell me which one you use and I'll check before we start." },
    ],
  },
  {
    id: "seo-aeo",
    name: "SEO, AEO and marketing",
    answer:
      "SEO helps your pages rank in search engines. AEO and GEO help assistants such as ChatGPT, Gemini and Perplexity understand and quote them. Both start with fast pages, clear answers and correct structured data, which I can build as well as advise on.",
    fit: [
      "Your site looks fine but nobody finds it",
      "AI assistants recommend competitors and never mention you",
      "You need content in both English and Hindi",
    ],
    gets: [
      { title: "Technical fixes", text: "Speed, metadata, sitemaps, structured data and crawler access, done in the code." },
      { title: "Pages that answer real questions", text: "Content planned around what people search for and what they need next." },
      { title: "Social content that supports it", text: "Posts for Instagram, YouTube, X and Facebook built from the same topics." },
    ],
    faqs: [
      { q: "What is the difference between SEO, AEO and GEO?", a: "SEO is about ranking in search results. AEO, answer engine optimisation, is about being used as a direct answer. GEO, generative engine optimisation, is about being cited in AI-written replies. They overlap, and one well-structured page can serve all three." },
      { q: "Can you guarantee a first-page ranking?", a: "No, and nobody honestly can. Google decides rankings. I can make sure the technical work and the content give your pages a fair chance, and show you the results in Search Console." },
    ],
  },
  {
    id: "full-stack-ai-products",
    name: "Full products, launched",
    answer:
      "I build complete AI products: the interface, the API, the database, sign-up, payments and deployment. You work with one developer who understands how all the parts fit, which suits a first version or an AI feature inside a system you already have.",
    fit: [
      "You have an idea and need a first version",
      "Your product needs an AI feature and your team hasn't built one",
      "You want one person responsible for the whole build",
    ],
    gets: [
      { title: "A written scope", text: "What will be built, what won't, and how we'll know it works." },
      { title: "The product", text: "A Python or Node.js backend, a React or Next.js interface, and the integrations it needs." },
      { title: "Launch", text: "Deployment, a walkthrough, and the code handed over to you." },
    ],
    faqs: [
      { q: "Which technologies do you use?", a: "Mostly Python with FastAPI for the backend and Next.js or React for the interface, with PostgreSQL, MySQL, SQL Server or MongoDB for data. I'll work with your existing stack where I can." },
      { q: "Can you add online payments?", a: "Yes. AstroVeda uses Razorpay with a wallet, per-minute billing and automatic refunds, and I've built subscription billing with usage metering." },
    ],
  },
];
