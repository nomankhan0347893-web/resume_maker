import Image from "next/image";
import { SignedIn, SignedOut, SignInButton, UserButton } from "@clerk/nextjs";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-[#0a0f2c] to-[#1a2745] text-gray-100">
      {/* Header */}
      <header className="flex justify-between items-center p-4">
        <h1 className="text-2xl font-bold">Resume & Cover Letter Maker</h1>
        <SignedIn>
          <UserButton />
        </SignedIn>
        <SignedOut>
          <SignInButton mode="modal" />
        </SignedOut>
      </header>

      {/* Main Hero */}
      <main className="flex flex-1 flex-col items-center justify-center px-4">
        <h2 className="text-5xl font-extrabold text-center mb-6">Craft Premium Resumes Instantly</h2>
        <p className="text-lg text-center max-w-xl mb-8">
          Leverage AI to generate tailored resumes and cover letters that land you interviews. Fast, beautiful, and secure.
        </p>
        <SignedOut>
          <SignInButton mode="modal">
            <button className="bg-[#ffb400] text-black font-semibold py-3 px-8 rounded-full hover:opacity-90 transition">
              Get Started
            </button>
          </SignInButton>
        </SignedOut>
        <SignedIn>
          <a href="/dashboard" className="bg-[#ffb400] text-black font-semibold py-3 px-8 rounded-full hover:opacity-90 transition">
            Go to Dashboard
          </a>
        </SignedIn>
      </main>

      {/* Footer */}
      <footer className="p-4 text-center text-sm opacity-70">
        © 2026 Resume & Cover Letter Maker. All rights reserved.
      </footer>
    </div>
  );
}
