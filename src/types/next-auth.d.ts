// types/next-auth.d.ts

import "next-auth";

declare module "next-auth" {
  interface Session {
    user: {
      user?: {
        username?: string | null;
      };
      name?: string | null;
      email?: string | null;
      image?: string | null;
    } & DefaultSession["user"];
  }

  interface User {
    username?: string | null;
    name?: string | null;
    email?: string | null;
    image?: string | null;
  }
}
