import Link from "next/link";
import { ArrowRight, MapPin, Users } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { listCompanies } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function CompaniesPage() {
  const companies = await listCompanies();

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-4 pt-7">
        <section className="sheet pt-10 p-6 sm:p-8">
          <span className="pin" aria-hidden="true" />
          <h1 className="notice-title text-4xl sm:text-5xl">
            Companies on the board
          </h1>
          <p className="mt-2 max-w-[56ch] text-[15px] leading-relaxed text-ink/75">
            Startups and product teams hiring early-career talent in India.
            Open a company to see its profile and every open role.
          </p>
        </section>

        {companies.length > 0 ? (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {companies.map((company, index) => (
              <article
                key={company.id}
                className="sheet flex flex-col p-6 pt-8"
                style={{
                  transform: `rotate(${index % 3 === 1 ? "-0.7deg" : index % 3 === 2 ? "0.6deg" : "0deg"})`,
                }}
              >
                <span className="pin" aria-hidden="true" />
                <h2 className="notice-title text-3xl">
                  <Link
                    href={`/companies/${company.slug}`}
                    className="underline-offset-4 hover:underline hover:decoration-stamp hover:decoration-[3px]"
                  >
                    {company.name}
                  </Link>
                </h2>
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-ink/75">
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="size-3.5" aria-hidden="true" />
                    {company.location}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Users className="size-3.5" aria-hidden="true" />
                    {company.employees} employees
                  </span>
                </div>
                <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-ink/75">
                  {company.description}
                </p>
                {company.tags.length > 0 && (
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {company.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="border border-ink/35 px-2 py-0.5 text-[10px] font-bold tracking-[0.12em] text-ink/70 uppercase"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
                <Link
                  href={`/companies/${company.slug}`}
                  className="link-ink mt-auto inline-flex items-center gap-1.5 pt-5 text-xs font-bold tracking-[0.12em] uppercase"
                >
                  View company
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        ) : (
          <div className="sheet mt-8 max-w-xl p-6 pt-8">
            <span className="pin" aria-hidden="true" />
            <p className="font-display text-2xl uppercase">
              No companies pinned yet.
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink/70">
              Hiring early-career talent? Create the first company profile and
              pin a role.
            </p>
            <Link href="/companies/create" className="btn-ink mt-4">
              Create a company profile
            </Link>
          </div>
        )}
      </main>
      <Footer />
    </>
  );
}
