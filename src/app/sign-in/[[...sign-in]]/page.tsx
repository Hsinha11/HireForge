import Link from "next/link";
import { SignIn } from "@clerk/nextjs";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function SignInPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto flex max-w-md flex-col items-center px-4 pt-10">
        <div className="sheet w-full p-6 pt-10 sm:p-8 sm:pt-10">
          <span className="pin" aria-hidden="true" />
          <h1 className="notice-title text-4xl">Welcome back</h1>
          <p className="mt-2 text-sm leading-relaxed text-ink/70">
            Sign in to apply for roles, post jobs or check applications.
          </p>
          <div className="mt-6 flex justify-center">
            <SignIn />
          </div>
          <p className="mt-5 text-center text-sm text-ink/70">
            New to HireForge?{" "}
            <Link href="/sign-up" className="link-ink font-semibold">
              Create an account
            </Link>
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
