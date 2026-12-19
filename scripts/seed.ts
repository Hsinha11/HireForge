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
    `Seeded ${companies.length} companies, ${rows.length} company jobs and ${externalJobs.length} external job.`
  );
}

main().catch((error) => {
  console.error("Seed failed:", error);
  process.exit(1);
});
