// Seed HireForge with illustrative sample companies and roles.
// All companies and URLs are fictional (.example domains).
// Run with: npm run seed  (needs NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY in .env)

import { createClient } from "@supabase/supabase-js";
import dotenv from "dotenv";

dotenv.config({ path: ".env" });

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!url || !serviceKey) {
  console.error(
    "Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY in .env"
  );
  process.exit(1);
}

const supabase = createClient(url, serviceKey, {
  auth: { persistSession: false, autoRefreshToken: false },
});

const hoursAgo = (hours: number) =>
  new Date(Date.now() - hours * 60 * 60 * 1000).toISOString();

const companies = [
  {
    name: "Kettle Labs",
    slug: "kettle-labs",
    website: "https://kettlelabs.example",
    location: "Bengaluru",
    employees: "11–50",
    tags: ["SaaS", "Billing"],
    description:
      "A small Bengaluru team building billing tools for neighbourhood cafés and cloud kitchens. Junior engineers ship customer-facing work in their first month.",
    owner_id: "seed-kettle-labs",
  },
  {
    name: "Postbox",
    slug: "postbox",
    website: "https://postbox.example",
    location: "Remote",
    employees: "1–10",
    tags: ["Design tools", "Remote"],
    description:
      "Remote-first studio building a simple inbox for freelancers to collect briefs, files and invoices in one thread.",
    owner_id: "seed-postbox",
  },
  {
    name: "LedgerLeap",
    slug: "ledger-leap",
    website: "https://ledgerleap.example",
    location: "Pune",
    employees: "51–200",
    tags: ["Fintech", "Payments"],
    description:
      "Pune-based fintech building reconciliation software for small lenders and cooperative banks.",
    owner_id: "seed-ledger-leap",
  },
  {
    name: "Mapkin",
    slug: "mapkin",
    website: "https://mapkin.example",
    location: "Hyderabad",
    employees: "51–200",
    tags: ["Logistics", "Maps"],
    description:
      "Hyderabad logistics startup making route planning and delivery tracking software for local fleets.",
    owner_id: "seed-mapkin",
  },
  {
    name: "Chai Labs",
    slug: "chai-labs",
    website: "https://chailabs.example",
    location: "Remote",
    employees: "1–10",
    tags: ["Consumer", "D2C"],
    description:
      "A tiny remote team building ordering and loyalty tools for independent tea shops across India.",
    owner_id: "seed-chai-labs",
  },
  {
    name: "Cocoon Health",
    slug: "cocoon-health",
    website: "https://cocoonhealth.example",
    location: "Bengaluru",
    employees: "51–200",
    tags: ["Healthtech", "Patient care"],
    description:
      "A Bengaluru health-tech team building appointment and follow-up tools for small clinics. New engineers pair with senior developers and talk to clinic staff in their first weeks.",
    owner_id: "seed-cocoon-health",
  },
  {
    name: "Paperboat Analytics",
    slug: "paperboat-analytics",
    website: "https://paperboat.example",
    location: "Mumbai",
    employees: "11–50",
    tags: ["Data", "Analytics"],
    description:
      "Mumbai analytics studio helping retail brands make sense of sales and inventory spreadsheets. The team favours plain dashboards and clear summaries over dashboards nobody opens.",
    owner_id: "seed-paperboat-analytics",
  },
  {
    name: "Nilgiri Systems",
    slug: "nilgiri-systems",
    website: "https://nilgirisystems.example",
    location: "Chennai",
    employees: "51–200",
    tags: ["DevTools", "Cloud"],
    description:
      "Chennai developer-tools company building deployment checks for small engineering teams. Documentation and small, well-tested features are treated as part of the product.",
    owner_id: "seed-nilgiri-systems",
  },
  {
    name: "Kalam Labs",
    slug: "kalam-labs",
    website: "https://kalamlabs.example",
    location: "New Delhi",
    employees: "11–50",
    tags: ["Edtech", "Learning"],
    description:
      "Delhi edtech team making practice and revision tools for students preparing for state entrance exams. Small product team, weekly releases, real student feedback.",
    owner_id: "seed-kalam-labs",
  },
  {
    name: "Indus Studio",
    slug: "indus-studio",
    website: "https://indusstudio.example",
    location: "Ahmedabad",
    employees: "1–10",
    tags: ["Design", "Web"],
    description:
      "A compact Ahmedabad design studio building websites and booking flows for local businesses. Designers and developers sit in the same room and ship together.",
    owner_id: "seed-indus-studio",
  },
  {
    name: "Banyan Works",
    slug: "banyan-works",
    website: "https://banyanworks.example",
    location: "Kolkata",
    employees: "11–50",
    tags: ["Edtech", "Content"],
    description:
      "Kolkata team building reading and study apps for school students, with a focus on low-bandwidth devices. Every feature starts with a classroom visit.",
    owner_id: "seed-banyan-works",
  },
  {
    name: "Tidewater Tech",
    slug: "tidewater-tech",
    website: "https://tidewatertech.example",
    location: "Kochi",
    employees: "11–50",
    tags: ["SaaS", "Maritime"],
    description:
      "Kochi software team building scheduling and compliance tools for small shipping agents. Junior engineers get a clear area to own and plenty of code review.",
    owner_id: "seed-tidewater-tech",
  },
  {
    name: "Saffron Stack",
    slug: "saffron-stack",
    website: "https://saffronstack.example",
    location: "Jaipur",
    employees: "1–10",
    tags: ["E-commerce", "D2C"],
    description:
      "A tiny Jaipur team building storefront tools for craft sellers who sell on WhatsApp and Instagram. Fast feedback loops, short releases, real shopkeepers on the other end.",
    owner_id: "seed-saffron-stack",
  },
  {
    name: "Gomti Games",
    slug: "gomti-games",
    website: "https://gomtigames.example",
    location: "Lucknow",
    employees: "1–10",
    tags: ["Gaming", "Mobile"],
    description:
      "Lucknow mobile games studio making small, regional-language puzzle games. A close-knit team where a junior developer can ship a level or a feature in their first sprint.",
    owner_id: "seed-gomti-games",
  },
];

const jobsByCompany: Record<
  string,
  {
    title: string;
    type: string;
    location: string;
    salary: number;
    description: string;
    created_at: string;
  }[]
> = {
  "kettle-labs": [
    {
      title: "Frontend Engineer",
      created_at: hoursAgo(2),
      type: "Full-time",
      location: "Bengaluru (Hybrid)",
      salary: 1400000,
      description:
        "Work with the founding team on our billing dashboard: React and TypeScript screens, small data tables and the odd gnarly CSV import.\n\nWe look for 0–3 years of experience, comfort with React, and evidence you have shipped something people can click. Share a link to anything you built, even a side project.",
    },
    {
      title: "Junior Backend Engineer",
      created_at: hoursAgo(140),
      type: "Full-time",
      location: "Bengaluru (Hybrid)",
      salary: 1100000,
      description:
        "Help keep invoice generation and payment webhooks reliable for hundreds of cafés. You will write small TypeScript services, add tests around money paths and learn to read logs before guessing.\n\nGood fit for someone with 0–2 years of experience, basic SQL and curiosity about how billing actually works.",
    },
  ],
  postbox: [
    {
      title: "Product Design Intern",
      created_at: hoursAgo(7),
      type: "Internship",
      location: "Remote (India)",
      salary: 35000,
      description:
        "A three-month remote internship on the inbox and file-review flows. You will turn rough problems into simple screens, test them with freelancers, and hand clean files to engineering.\n\nPortfolio over pedigree. Figma or a similar tool is expected; curiosity is mandatory.",
    },
    {
      title: "Frontend Engineer",
      created_at: hoursAgo(190),
      type: "Full-time",
      location: "Remote (India)",
      salary: 1000000,
      description:
        "Own small features across our inbox: keyboard shortcuts, attachment previews and the shared review view. The stack is React, TypeScript and Tailwind, with a strong bias towards simple components.\n\nWe are looking for 1–3 years of experience and someone comfortable working async with clear written updates.",
    },
  ],
  "ledger-leap": [
    {
      title: "Backend Engineer",
      created_at: hoursAgo(28),
      type: "Full-time",
      location: "Pune (Hybrid)",
      salary: 1200000,
      description:
        "Help build reconciliation APIs and scheduled jobs for small lenders. You will work in TypeScript and Postgres, write tests for money-moving paths, and learn why finance software is careful software.\n\n0–2 years of experience; strong fundamentals matter more than a long list of frameworks.",
    },
    {
      title: "Junior Support Engineer",
      created_at: hoursAgo(96),
      type: "Full-time",
      location: "Pune (On-site)",
      salary: 600000,
      description:
        "Be the first human lenders talk to when a settlement looks off. You will triage tickets, reproduce issues, write clear notes for engineering, and improve the help docs as you go.\n\nGood for someone who enjoys debugging with people, not just code.",
    },
  ],
  mapkin: [
    {
      title: "Junior QA Engineer",
      created_at: hoursAgo(50),
      type: "Full-time",
      location: "Hyderabad (On-site)",
      salary: 750000,
      description:
        "Test our route-planning and delivery-tracking apps on web and Android. You will write clear bug reports, keep a small regression checklist alive, and pair with developers before releases.\n\nNo prior work experience required — show us how you think about edge cases.",
    },
    {
      title: "Frontend Engineer",
      created_at: hoursAgo(170),
      type: "Full-time",
      location: "Hyderabad (Hybrid)",
      salary: 950000,
      description:
        "Build the dispatch screen that fleet managers keep open all day: live delivery lists, route summaries and a map view that stays fast on office laptops. React and TypeScript, with plenty of room to simplify rough edges.\n\n0–3 years of experience. Bonus points if you have touched maps or real-time data before.",
    },
  ],
  "chai-labs": [
    {
      title: "Frontend Intern",
      created_at: hoursAgo(74),
      type: "Internship",
      location: "Remote (India)",
      salary: 25000,
      description:
        "Six-month remote internship working on an ordering page and a loyalty dashboard for tea shops. React and Tailwind, small interfaces, real users.\n\nSend a link to something you have built and two lines on what you would improve in it.",
    },
    {
      title: "React Native Developer",
      created_at: hoursAgo(235),
      type: "Full-time",
      location: "Remote (India)",
      salary: 700000,
      description:
        "Help rebuild our tea-shop ordering app for small Android phones and patchy networks. You will ship small screens end to end, test on real devices and keep the app under a tight size budget.\n\n1–3 years of experience with React Native or a strong React background and an appetite to learn it.",
    },
  ],
  "cocoon-health": [
    {
      title: "Junior Full-stack Engineer",
      created_at: hoursAgo(16),
      type: "Full-time",
      location: "Bengaluru (Hybrid)",
      salary: 1300000,
      description:
        "Work on clinic appointment flows and follow-up reminders: Next.js screens on top, small Postgres-backed routes underneath. You will shadow a senior engineer for the first weeks and then own a small area of the product.\n\n0–3 years of experience. We care more about clean, readable code than a long framework list.",
    },
    {
      title: "Product Design Intern",
      created_at: hoursAgo(205),
      type: "Internship",
      location: "Bengaluru (On-site)",
      salary: 40000,
      description:
        "Spend six months designing patient intake forms and reminder screens that receptionists can use without training. You will observe clinics, sketch flows and test prototypes with real staff.\n\nA small portfolio with one or two well-explained case studies is enough.",
    },
  ],
  "paperboat-analytics": [
    {
      title: "Junior Business Analyst",
      created_at: hoursAgo(11),
      type: "Full-time",
      location: "Mumbai (Hybrid)",
      salary: 700000,
      description:
        "Turn messy retail sales exports into clear weekly summaries for brand teams. You will write SQL, tidy spreadsheets, build simple dashboards and explain what changed and why in plain language.\n\n0–2 years of experience; comfort with Excel or Sheets and basic SQL is enough to start.",
    },
    {
      title: "Data Science Intern",
      created_at: hoursAgo(152),
      type: "Internship",
      location: "Mumbai (Hybrid)",
      salary: 30000,
      description:
        "A six-month internship on demand forecasting for small retail chains. Expect clean-up work, simple models, backtests and charts that a store manager can read at a glance.\n\nPython and pandas basics expected. Show us a notebook or project you enjoyed working on.",
    },
  ],
  "nilgiri-systems": [
    {
      title: "Junior Platform Engineer",
      created_at: hoursAgo(42),
      type: "Full-time",
      location: "Chennai (Hybrid)",
      salary: 1100000,
      description:
        "Help maintain the scripts and small services that run deployment checks for our customers. You will touch Docker, GitHub Actions and a little Go, with senior engineers reviewing every change.\n\n0–2 years of experience and a genuine interest in how software gets shipped.",
    },
    {
      title: "Technical Writer Intern",
      created_at: hoursAgo(182),
      type: "Internship",
      location: "Chennai (Hybrid)",
      salary: 28000,
      description:
        "Work with engineers to rewrite setup guides and API references so a first-time user can get a project running in ten minutes. You will test every step yourself and cut whatever is confusing.\n\nClear writing matters more than prior experience. Send a sample of anything you have written or documented.",
    },
  ],
  "kalam-labs": [
    {
      title: "Full-stack Engineer",
      created_at: hoursAgo(64),
      type: "Full-time",
      location: "New Delhi (Hybrid)",
      salary: 1200000,
      description:
        "Build practice sets and progress tracking for students preparing for state entrance exams. You will work across Next.js pages and Postgres queries, and ship directly to students every week.\n\n0–3 years of experience. Hindi or another regional language is a plus for reading student feedback.",
    },
    {
      title: "Junior Android Developer",
      created_at: hoursAgo(262),
      type: "Full-time",
      location: "New Delhi (On-site)",
      salary: 850000,
      description:
        "Work on our offline-first Android app: downloadable lessons, low-data sync and simple quiz screens that work on entry-level phones. Kotlin, small releases and plenty of pairing.\n\n0–2 years of experience, or a portfolio of Android side projects you can walk us through.",
    },
  ],
  "indus-studio": [
    {
      title: "UI/UX Designer",
      created_at: hoursAgo(22),
      type: "Full-time",
      location: "Ahmedabad (Hybrid)",
      salary: 600000,
      description:
        "Design booking flows and marketing pages for local businesses — salons, tuition centres, small clinics. You will sit with the developer building it, so ideas go from sketch to live in days, not months.\n\n1–3 years of experience or a strong portfolio. Figma fluency and an eye for type and spacing matter most.",
    },
    {
      title: "Frontend Developer (Contract)",
      created_at: hoursAgo(118),
      type: "Contract",
      location: "Ahmedabad (Hybrid)",
      salary: 720000,
      description:
        "A six-month contract building responsive marketing sites and small booking flows. React or Astro on the front, lightweight CMS on the back, with a designer working directly alongside you.\n\n0–3 years of experience. Send links to live sites you built.",
    },
  ],
  "banyan-works": [
    {
      title: "Junior Backend Developer",
      created_at: hoursAgo(88),
      type: "Full-time",
      location: "Kolkata (Hybrid)",
      salary: 850000,
      description:
        "Build the services behind reading assignments and progress reports for school students. Node and Postgres, small endpoints, careful caching for slow connections.\n\n0–2 years of experience and comfort writing basic tests. School or teaching exposure is a bonus.",
    },
    {
      title: "UX Research Intern",
      created_at: hoursAgo(198),
      type: "Internship",
      location: "Kolkata (Hybrid)",
      salary: 26000,
      description:
        "Spend four months talking to students and teachers about how they read on shared devices in low-bandwidth homes. You will write short interview guides, take clean notes and turn findings into one-page summaries for the team.\n\nNo formal research background needed — curiosity and honest note-taking go a long way.",
    },
  ],
  "tidewater-tech": [
    {
      title: "Junior DevOps Engineer",
      created_at: hoursAgo(54),
      type: "Full-time",
      location: "Kochi (Hybrid)",
      salary: 900000,
      description:
        "Help keep our customer deployments healthy: CI pipelines, basic monitoring, deploy scripts and small AWS changes. You will pair with senior engineers and learn the why behind each safeguard.\n\n0–2 years of experience with Linux and a scripting language. Familiarity with any cloud provider helps.",
    },
    {
      title: "Frontend Engineer",
      created_at: hoursAgo(158),
      type: "Full-time",
      location: "Kochi (Hybrid)",
      salary: 1050000,
      description:
        "Build scheduling boards and document checklists for shipping agents who are not always comfortable with software. Clear tables, good filters and forgiving forms are the core of the job.\n\n1–3 years of experience with React and TypeScript. Patience for talking to actual users is essential.",
    },
  ],
  "saffron-stack": [
    {
      title: "React Developer",
      created_at: hoursAgo(34),
      type: "Full-time",
      location: "Jaipur (Hybrid)",
      salary: 650000,
      description:
        "Build storefront pages and WhatsApp order links for craft sellers who run their business from a phone. Small React app, simple API routes and a lot of direct feedback from shopkeepers.\n\n0–3 years of experience. Comfort with React is the main requirement; the rest you can learn here.",
    },
    {
      title: "Junior Product Manager",
      created_at: hoursAgo(242),
      type: "Full-time",
      location: "Jaipur (On-site)",
      salary: 750000,
      description:
        "Own a small slice of our storefront product: talk to sellers, write clear one-page specs, test changes before release and keep the roadmap honest. You will work directly with the founders.\n\n0–2 years of experience in product, operations or a founder-led startup. Strong writing skills expected.",
    },
  ],
  "gomti-games": [
    {
      title: "Junior Unity Developer",
      created_at: hoursAgo(58),
      type: "Full-time",
      location: "Lucknow (Hybrid)",
      salary: 700000,
      description:
        "Help build small puzzle levels and menu flows for our regional-language mobile games. Unity and C#, tight builds for low-end Android devices, and lots of playtesting with real players.\n\n0–2 years of experience or a playable Unity project we can try on our phones.",
    },
    {
      title: "2D Game Artist",
      created_at: hoursAgo(288),
      type: "Freelance",
      location: "Lucknow (Remote)",
      salary: 480000,
      description:
        "Draw characters, tiles and simple UI pieces for a small Hindi and Bhojpuri puzzle game collection. Flexible hours, a friendly art lead and credit in the game.\n\nSend a portfolio of character or tile art. Vector or pixel styles are both welcome.",
    },
  ],
};

const externalJobs = [
  {
    title: "Junior Data Analyst",
    created_at: hoursAgo(32),
    company_name: "Censusworks",
    location: "Remote (India)",
    type: "Full-time",
    salary: 600000,
    description:
      "A hand-picked external listing: work with a small research team cleaning survey data, building simple dashboards and writing plain-language summaries.\n\nApply on the company's own careers page.",
    external_url: "https://censusworks.example/careers/junior-data-analyst",
    is_external: true,
    posted_by: "admin",
    admin_id: "seed-admin",
  },
  {
    title: "Junior Web Developer",
    created_at: hoursAgo(46),
    company_name: "Paperplane Studio",
    location: "Mumbai (Hybrid)",
    type: "Full-time",
    salary: 550000,
    description:
      "A hand-picked external listing: work with a small Mumbai studio building campaign sites and simple booking flows for local businesses.\n\nApply on the company's own careers page.",
    external_url: "https://paperplanestudio.example/careers/junior-web-developer",
    is_external: true,
    posted_by: "admin",
    admin_id: "seed-admin",
  },
  {
    title: "Data Analyst Intern",
    created_at: hoursAgo(60),
    company_name: "Lotus Metrics",
    location: "Chennai (On-site)",
    type: "Internship",
    salary: 30000,
    description:
      "A hand-picked external listing: spend six months with a Chennai analytics team cleaning survey data, building small dashboards and presenting what the numbers say.\n\nApply on the company's own careers page.",
    external_url: "https://lotusmetrics.example/careers/data-analyst-intern",
    is_external: true,
    posted_by: "admin",
    admin_id: "seed-admin",
  },
  {
    title: "Junior Frontend Developer",
    created_at: hoursAgo(80),
    company_name: "Awadh Tech Works",
    location: "Lucknow (Hybrid)",
    type: "Full-time",
    salary: 480000,
    description:
      "A hand-picked external listing: join a small Lucknow product team building booking pages for coaching centres. You will write React screens, fix layout bugs and learn to ship small features weekly.\n\nApply on the company's own careers page.",
    external_url: "https://awadhtechworks.example/careers/junior-frontend-developer",
    is_external: true,
    posted_by: "admin",
    admin_id: "seed-admin",
  },
  {
    title: "Product Operations Associate",
    created_at: hoursAgo(88),
    company_name: "Yamuna Labs",
    location: "New Delhi (On-site)",
    type: "Full-time",
    salary: 520000,
    description:
      "A hand-picked external listing: keep a Delhi edtech company's release calendar and customer feedback organised. You will write release notes, test new flows and flag anything confusing before launch.\n\nApply on the company's own careers page.",
    external_url: "https://yamunalabs.example/careers/product-operations-associate",
    is_external: true,
    posted_by: "admin",
    admin_id: "seed-admin",
  },
  {
    title: "React Native Intern",
    created_at: hoursAgo(102),
    company_name: "Pink City Apps",
    location: "Jaipur (On-site)",
    type: "Internship",
    salary: 22000,
    description:
      "A hand-picked external listing: spend six months with a Jaipur mobile studio building screens for a local travel guide app. Expect real tickets, code reviews and a finished feature by the end.\n\nApply on the company's own careers page.",
    external_url: "https://pinkcityapps.example/careers/react-native-intern",
    is_external: true,
    posted_by: "admin",
    admin_id: "seed-admin",
  },
  {
    title: "Junior Backend Developer",
    created_at: hoursAgo(112),
    company_name: "Hooghly Software",
    location: "Kolkata (Hybrid)",
    type: "Full-time",
    salary: 650000,
    description:
      "A hand-picked external listing: work on Node and Postgres services for a Kolkata logistics platform. You will add API endpoints, write tests and learn how the team traces slow queries.\n\nApply on the company's own careers page.",
    external_url: "https://hooghlysoftware.example/careers/junior-backend-developer",
    is_external: true,
    posted_by: "admin",
    admin_id: "seed-admin",
  },
  {
    title: "UI Designer",
    created_at: hoursAgo(126),
    company_name: "Sabarmati Studio",
    location: "Ahmedabad (On-site)",
    type: "Full-time",
    salary: 500000,
    description:
      "A hand-picked external listing: design dashboards and mobile screens for a small Ahmedabad studio working with local retailers. You will turn rough briefs into simple, tested layouts.\n\nApply on the company's own careers page.",
    external_url: "https://sabarmatistudio.example/careers/ui-designer",
    is_external: true,
    posted_by: "admin",
    admin_id: "seed-admin",
  },
  {
    title: "Support Engineer",
    created_at: hoursAgo(138),
    company_name: "Backwater Cloud",
    location: "Kochi (Hybrid)",
    type: "Full-time",
    salary: 450000,
    description:
      "A hand-picked external listing: help small businesses get set up on a Kochi cloud hosting product. You will answer tickets, reproduce issues and write short help guides.\n\nApply on the company's own careers page.",
    external_url: "https://backwatercloud.example/careers/support-engineer",
    is_external: true,
    posted_by: "admin",
    admin_id: "seed-admin",
  },
];

async function main() {
  console.log("Seeding HireForge sample data…");

  const ownerIds = companies.map((company) => company.owner_id);
  const { error: deleteCompaniesError } = await supabase
    .from("companies")
    .delete()
    .in("owner_id", ownerIds);
  if (deleteCompaniesError) throw deleteCompaniesError;

  const { error: deleteAdminError } = await supabase
    .from("jobs")
    .delete()
    .eq("admin_id", "seed-admin");
  if (deleteAdminError) throw deleteAdminError;

  const { data: insertedCompanies, error: companiesError } = await supabase
    .from("companies")
    .insert(companies)
    .select("id, slug");
  if (companiesError) throw companiesError;

  const idBySlug = new Map(
    (insertedCompanies ?? []).map((company) => [company.slug, company.id])
  );

  const rows = companies.flatMap((company) =>
    (jobsByCompany[company.slug] ?? []).map((job) => ({
      ...job,
      company_id: idBySlug.get(company.slug),
      company_name: company.name,
      is_external: false,
      posted_by: "company",
    }))
  );

  if (rows.length > 0) {
    const { error } = await supabase.from("jobs").insert(rows);
    if (error) throw error;
  }

  const { error: externalError } = await supabase
    .from("jobs")
    .insert(externalJobs);
  if (externalError) throw externalError;

  console.log(
    `Seeded ${companies.length} companies, ${rows.length} company jobs and ${externalJobs.length} external jobs.`
  );
}

main().catch((error) => {
  console.error("Seed failed:", error);
  process.exit(1);
});
