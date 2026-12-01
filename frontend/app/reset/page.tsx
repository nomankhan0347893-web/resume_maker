import { cookies } from "next/headers";

export default async function ResetPage() {
  const cookieStore = await cookies();
  
  // Clear Clerk HttpOnly cookies from the server
  cookieStore.delete('__session');
  cookieStore.delete('__client_uat');

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white">
      <h1 className="text-3xl font-bold mb-4">Old Session Cleared! 🧹</h1>
      <p className="text-lg mb-8">
        Your browser's stale cookies have been successfully wiped from the server!
      </p>
      <a 
        href="/" 
        className="bg-[#ffb400] text-black font-semibold py-3 px-8 rounded-full hover:opacity-90 transition"
      >
        Go Back to Home
      </a>
      {/* We add a small client script just to clear localStorage as well */}
      <script dangerouslySetInnerHTML={{ __html: `localStorage.clear(); sessionStorage.clear();` }} />
    </div>
  );
}
