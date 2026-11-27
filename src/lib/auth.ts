import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import bcrypt from "bcryptjs";
import { db } from "@/lib/db";

declare global {
  var _loginAttempts:
    | Map<string, { count: number; until: number }>
    | undefined;
}

const loginAttempts = global._loginAttempts || new Map();
if (process.env.NODE_ENV !== "production") {
  global._loginAttempts = loginAttempts;
}

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Hotel Kohinoor Account",
      credentials: {
        identifier: { label: "Mobile or Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.identifier || !credentials?.password) {
          throw new Error("Please enter your mobile number and password");
        }

        const now = Date.now();
        const identifier = credentials.identifier.trim().toLowerCase();
        const rateKey = `login:${identifier}`;
        const previous = loginAttempts.get(rateKey);
        if (previous && previous.count >= 5 && now < previous.until) {
          throw new Error("Too many login attempts. Please try again after 15 minutes.");
        }
        const user = await db.getUserByPhoneOrEmail(credentials.identifier);
        if (!user) {
          loginAttempts.set(rateKey, {
            count: (previous?.count || 0) + 1,
            until: now + 15 * 60 * 1000,
          });
          throw new Error("No account found with this mobile number. Please register first.");
        }

        const isValid = await bcrypt.compare(credentials.password, user.password);
        if (!isValid) {
          loginAttempts.set(rateKey, {
            count: (previous?.count || 0) + 1,
            until: now + 15 * 60 * 1000,
          });
          throw new Error("Incorrect password. Please check your credentials.");
        }
        loginAttempts.delete(rateKey);

        return {
          id: user.id,
          name: user.name,
          email: user.email,
          phone: user.phone,
          role: user.role,
        };
      },
    }),
  ],
  session: {
    strategy: "jwt",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.phone = (user as any).phone;
        token.role = (user as any).role;
      }
      return token;
    },
    async session({ session, token }) {
      if (token && session.user) {
        (session.user as any).id = token.id as string;
        (session.user as any).phone = token.phone as string;
        (session.user as any).role = token.role as string;
      }
      return session;
    },
  },
  pages: {
    signIn: "/login",
  },
  secret: process.env.NEXTAUTH_SECRET,
};
