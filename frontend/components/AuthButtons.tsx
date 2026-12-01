"use client";

import { useAuth, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";

const hasClerk = Boolean(process.env.NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY);

function ClerkHeaderAuth() {
  const { isLoaded, userId } = useAuth();

  if (!isLoaded) return <div className="w-8 h-8 rounded-full border-2 border-gray-500 animate-spin" />;

  if (userId) {
    return <UserButton />;
  }

  return (
    <div className="flex gap-4">
      <SignInButton mode="modal" />
      <SignUpButton mode="modal" />
    </div>
  );
}

export function HeaderAuth() {
  if (!hasClerk) {
    return (
      <a href="/dashboard" className="text-sm font-medium text-gray-200 hover:text-white transition">
        Dashboard
      </a>
    );
  }
  return <ClerkHeaderAuth />;
}

function ClerkHeroAuth() {
  const { isLoaded, userId } = useAuth();

  if (!isLoaded) return null;

  if (userId) {
    return (
      <a href="/dashboard" className="bg-[#ffb400] text-black font-semibold py-3 px-8 rounded-full hover:opacity-90 transition">
        Go to Dashboard
      </a>
    );
  }

  return (
    <SignInButton mode="modal">
      <button className="bg-[#ffb400] text-black font-semibold py-3 px-8 rounded-full hover:opacity-90 transition">
        Get Started
      </button>
    </SignInButton>
  );
}

export function HeroAuth() {
  if (!hasClerk) {
    return (
      <a href="/dashboard" className="bg-[#ffb400] text-black font-semibold py-3 px-8 rounded-full hover:opacity-90 transition">
        Get Started
      </a>
    );
  }
  return <ClerkHeroAuth />;
}
