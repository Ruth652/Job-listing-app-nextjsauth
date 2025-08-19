import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import bcrypt from "bcryptjs";

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "text" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null;
        }

      
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/login`,{
            method:"POST",
            headers: { "Content-Type": "application/json" },
            body:JSON.stringify({
                email:credentials.email,
                password:credentials.password,
            }),
        });
        if (!res.ok) {
            console.error("Login failed", await res.text());
            return null;
          }

          const data = await res.json();
          if (!res.ok || !data?.data) return null;

            const { accessToken, refreshToken, ...user } = data.data;
        return {
            ...user,
            accessToken,
            refreshToken,
        };
      },
    }),

GoogleProvider({
    clientId:process.env.GOOGLE_CLIENT_ID!,
    clientSecret:process.env.GOOGLE_CLIENT_SECRET!,
})
  ],
  session: {
    strategy: "jwt", 
  },
  callbacks: {
    async jwt({ token, user, account }) {
      if (user) {
        token.accessToken = user?.accessToken;
        token.refreshToken = user?.refreshToken;
        token.id = user.id;
        token.role = user?.role;
        token.provider = account?.provider || "credentials";
      }
      return token;
    },
    async session({ session, token }) {
      if (token) {
        session.user.id = token.id;
        session.user.role = token.role;
        session.user.provider = token.provider;
        session.user.accessToken = token?.accessToken;
        session.user.refreshToken = token?.refreshToken;
      }
      return session;
    },
  },
  pages: {
    signIn: "/login",
  },
  secret: process.env.NEXTAUTH_SECRET,
});

export { handler as GET, handler as POST };
