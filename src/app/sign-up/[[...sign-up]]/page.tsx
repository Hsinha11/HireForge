import Link from "next/link";
import { SignUp } from "@clerk/nextjs";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function SignUpPage() {
  return (
    <>
      <Navbar />
      <main className="mx-auto flex max-w-md flex-col items-center px-4 pt-10">
        <div className="sheet w-full p-6 pt-10 sm:p-8 sm:pt-10">
          <span className="pin" aria-hidden="true" />
          <h1 className="notice-title text-4xl">Join HireForge</h1>
          <p className="mt-2 text-sm leading-relaxed text-ink/70">
            One account works for applying to roles and, if you are hiring,
            pinning them to the board.
          </p>
          <div className="mt-6 flex justify-center">
            <SignUp />
          </div>
          <p className="mt-5 text-center text-sm text-ink/70">
            Already have an account?{" "}
            <Link href="/sign-in" className="link-ink font-semibold">
              Sign in
            </Link>
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
