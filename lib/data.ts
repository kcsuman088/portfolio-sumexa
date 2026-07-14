import {
  BarChart3,
  Bot,
  Brush,
  ChartNoAxesCombined,
  CheckCircle2,
  Cpu,
  LineChart,
  Mail,
  Megaphone,
  Search,
  Sparkles,
  Target,
  Workflow
} from "lucide-react";

export const brand = {
  name: "sumeXa",
  owner: "Suman KC",
  role: "AI Marketing Expert & Marketing Consultant",
  email: "suman.kc0888@gmail.com",
  phone: "+977 9744254833",
  location: "Kamalpokhari, Kathmandu, Nepal"
};

export const navItems = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" }
];

export const stats = [
  { value: "100+", label: "Projects" },
  { value: "95%", label: "Client Satisfaction" },
  { value: "5+", label: "Years Experience" },
  { value: "24/7", label: "Support" }
];

export const problems = [
  {
    problem: "Businesses struggle to generate quality leads.",
    solution: "AI-powered lead generation strategies that attract buyers, not browsers."
  },
  {
    problem: "Poor Google rankings keep great offers hidden.",
    solution: "Advanced SEO optimization built around intent, content depth, and technical clarity."
  },
  {
    problem: "Low conversion rates drain traffic value.",
    solution: "Conversion-focused funnels that turn clicks into confident actions."
  },
  {
    problem: "Ad budgets disappear without a growth loop.",
    solution: "AI-driven Meta Ads optimization with creative testing and transparent reporting."
  }
];

export const services = [
  {
    title: "SEO Optimization",
    slug: "seo-optimization",
    icon: Search,
    summary: "Rank for buyer-intent keywords with technical SEO, content systems, and authority building.",
    benefits: ["Technical audits", "Keyword strategy", "Content optimization", "Local SEO"],
    process: ["Audit", "Roadmap", "Optimization", "Reporting"]
  },
  {
    title: "AI Marketing",
    slug: "ai-marketing",
    icon: Bot,
    summary: "Use AI to sharpen messaging, automate research, personalize journeys, and scale campaigns.",
    benefits: ["AI workflows", "Persona research", "Campaign intelligence", "Automation playbooks"],
    process: ["Discovery", "AI stack setup", "Campaign build", "Iteration"]
  },
  {
    title: "Meta Ads",
    slug: "meta-ads",
    icon: Megaphone,
    summary: "Launch smarter Facebook and Instagram campaigns with testing, tracking, and creative strategy.",
    benefits: ["Ad strategy", "Creative testing", "Audience targeting", "Budget optimization"],
    process: ["Offer mapping", "Creative plan", "Launch", "Scale"]
  },
  {
    title: "Email Marketing",
    slug: "email-marketing",
    icon: Mail,
    summary: "Build nurture sequences and campaigns that convert cold attention into long-term customers.",
    benefits: ["Welcome flows", "Newsletters", "Segmentation", "Copywriting"],
    process: ["List review", "Flow design", "Copy", "Optimization"]
  },
  {
    title: "Graphic Design",
    slug: "graphic-design",
    icon: Brush,
    summary: "Create premium visual assets for ads, social media, funnels, and brand campaigns.",
    benefits: ["Ad creatives", "Social kits", "Brand visuals", "Campaign graphics"],
    process: ["Brief", "Concept", "Design", "Delivery"]
  },
  {
    title: "Marketing Strategy",
    slug: "marketing-strategy",
    icon: Target,
    summary: "Clarify your positioning, offers, channels, and growth priorities with a practical roadmap.",
    benefits: ["Positioning", "Offer strategy", "Channel planning", "KPI mapping"],
    process: ["Research", "Strategy", "Action plan", "Review"]
  },
  {
    title: "Business Consultation",
    slug: "business-consultation",
    icon: LineChart,
    summary: "Get focused guidance on growth, brand visibility, lead generation, and marketing operations.",
    benefits: ["Growth planning", "Funnel review", "Competitive insights", "Execution support"],
    process: ["Session", "Diagnosis", "Recommendations", "Next steps"]
  },
  {
    title: "Automation",
    slug: "automation",
    icon: Workflow,
    summary: "Connect tools, automate repetitive work, and build lean marketing systems that save time.",
    benefits: ["Lead routing", "CRM workflows", "Reporting automation", "AI assistants"],
    process: ["Map", "Build", "Test", "Improve"]
  }
];

export const whyChoose = [
  { title: "AI-powered marketing", icon: Cpu, text: "Modern workflows help campaigns move faster and learn quicker." },
  { title: "ROI-focused strategies", icon: ChartNoAxesCombined, text: "Every campaign starts with the numbers that matter to growth." },
  { title: "Transparent reporting", icon: BarChart3, text: "Clear dashboards and plain-language insights keep decisions simple." },
  { title: "Growth-driven approach", icon: Sparkles, text: "Brand, traffic, funnels, and automation work together as one system." },
  { title: "Creative campaigns", icon: Brush, text: "Memorable ideas backed by performance thinking and testing." },
  { title: "Personal consultation", icon: CheckCircle2, text: "Direct guidance from Suman KC, tailored to your stage and goals." }
];

export const blogPosts = [
  {
    title: "How AI Marketing Turns Small Teams Into Growth Engines",
    slug: "ai-marketing-growth-engine",
    category: "AI Marketing",
    date: "2026-06-18",
    excerpt: "A practical look at using AI for research, campaign planning, content, reporting, and faster iteration.",
    readTime: "5 min read"
  },
  {
    title: "SEO for Service Businesses: Ranking Where Buyers Search",
    slug: "seo-service-businesses",
    category: "SEO",
    date: "2026-06-02",
    excerpt: "The search strategy service businesses need when they want fewer vanity metrics and more booked calls.",
    readTime: "6 min read"
  },
  {
    title: "Meta Ads That Stop Wasting Budget",
    slug: "meta-ads-budget",
    category: "Paid Ads",
    date: "2026-05-21",
    excerpt: "How to structure testing, creative, audiences, and landing pages before scaling spend.",
    readTime: "4 min read"
  },
  {
    title: "The Consultant's Guide to Better Conversion Funnels",
    slug: "conversion-funnels",
    category: "Strategy",
    date: "2026-05-07",
    excerpt: "Simple funnel improvements that help prospects understand value and take the next step.",
    readTime: "7 min read"
  }
];

export const serviceOptions = [
  "SEO Audit",
  "Business Consultation",
  "SEO Optimization",
  "Meta Ads",
  "Graphic Design",
  "Email Marketing",
  "AI Marketing",
  "Automation",
  "Other"
];

export const serviceQueryMap: Record<string, string> = {
  "seo-audit": "SEO Audit",
  "business-consultation": "Business Consultation"
};

export const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com" },
  { label: "Facebook", href: "https://www.facebook.com" },
  { label: "Instagram", href: "https://www.instagram.com" },
  { label: "X", href: "https://x.com" }
];
