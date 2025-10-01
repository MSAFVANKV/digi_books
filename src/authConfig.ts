
import type { NextAuthConfig } from "next-auth";

export const authConfig = {
  pages: {
    signIn: "/login",
  },
  callbacks: {
    async authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const protectedRoutes = [
        "/dashboard",
        "/wallet",
        "/earnings",
        "/forgot-pin",
        "/campaigns",
        "/products",
        "/settings"
      ];

      const isProtectedRoutes = protectedRoutes.some((route) =>
        nextUrl.pathname.startsWith(route)
      );

      if (!isLoggedIn) {
        if (isProtectedRoutes) return false;
        return true;
      }


      // Allow access to protected routes
      if (isProtectedRoutes) return true;

      // Redirect logged-in users from public routes
      if (!isProtectedRoutes && isLoggedIn) {
        return Response.redirect(new URL("/dashboard", nextUrl));
      }

      return true;
    },
  },
  providers: [],
} satisfies NextAuthConfig;