import { clerkMiddleware } from "@clerk/nextjs/server";

export default clerkMiddleware((auth, req) => {
  console.log("CLERK MIDDLEWARE RUNNING FOR:", req.url);
});

export const config = {
  matcher: [
    // Match all paths except static assets
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:css|js|gif|svg|png|jpg|jpeg|webp|woff2?|ttf|json|txt)).*)',
    '/api/(.*)',
    '/trpc/(.*)',
    '/__clerk/:path*',
  ],
};
