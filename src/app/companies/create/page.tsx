import Link from "next/link";
import { redirect } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CreateCompanyForm from "@/components/CreateCompanyForm";
import { requireUserId } from "@/lib/auth";
import { getOwnedCompany } from "@/lib/data";
import { ArrowLeft } from "lucide-react";

export const dynamic = "force-dynamic";

export default async function CreateCompanyPage() {
  const userId = await requireUserId();
  if (!userId) redirect("/sign-in");

  const owned = await getOwnedCompany(userId);
  if (owned) redirect("/dashboard");

  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-3xl px-4 pt-7">
        <Link
          href="/"
          className="board-link inline-flex items-center gap-1.5 text-sm font-semibold"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to home
        </Link>
        <section className="sheet mt-4 p-6 pt-10 sm:p-9 sm:pt-12">
          <span className="pin" aria-hidden="true" />
          <h1 className="notice-title text-4xl sm:text-5xl">
            Put your company on the board
          </h1>
          <p className="mt-3 max-w-[58ch] text-[15px] leading-relaxed text-ink/75">
            One profile per account. Once it is on the board you can post jobs and
            read every application they receive.
          </p>
          <CreateCompanyForm />
        </section>
      </main>
      <Footer />
    </>
  );
}
