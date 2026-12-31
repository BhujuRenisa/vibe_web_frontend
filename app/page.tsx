
import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#EBDCDA] text-[#2B2B2B]">

      {/* Navigation Bar */}
      <nav className="flex items-center justify-between px-8 md:px-16 py-6">
        <h1 className="text-3xl font-bold text-[#D9534F]">
          VIBE 
        </h1>

        <div className="flex items-center gap-6">
          <Link
            href="/login"
            className="font-medium hover:text-[#D9534F]"
          >
            Login
          </Link>

          <Link
            href="/register"
            className="rounded-full bg-[#D9534F] px-6 py-3 text-white font-medium hover:bg-[#c74642]"
          >
            Sign Up
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="flex min-h-[75vh] flex-col items-center justify-center px-6 text-center">

        
        <h2 className="max-w-3xl text-5xl font-bold leading-tight md:text-7xl">
          Find your kind
          <span className="text-[#D9534F]"> of people.</span>
        </h2>

        <p className="mt-6 max-w-xl text-lg leading-8 text-[#665B59]">
          Meet new people, discover shared interests and
          build meaningful connections. Your next great
          connection starts with a vibe.
        </p>

        <div className="mt-9 flex flex-col gap-4 sm:flex-row">
          <Link
            href="/register"
            className="rounded-full bg-[#D9534F] px-9 py-4 font-semibold text-white shadow-md transition "
          >
            Get Started
          </Link>

          <Link
            href="/login"
            className="rounded-full border border-[#D9534F] px-9 py-4 font-semibold text-[#D9534F] "
          >
            I already have an account
          </Link>
        </div>

      </section>
    </main>
  );
}
