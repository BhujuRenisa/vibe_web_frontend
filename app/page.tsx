import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center gap-5">
      <h1 className="text-4xl font-bold text-[#D9534F]">vibe.</h1>

      <p>Meet people who share your interests.</p>

      <Link href="/register">Create Account</Link>
      <Link href="/login">Login</Link>
    </main>
  );
}