import { ReduxProvider } from "@/lib/redux/provider";
import { NextAuthProvider } from "@/lib/providers/NextAuthProvider";
import "./globals.css";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <NextAuthProvider>
        <ReduxProvider>
          <body>{children}</body>
        </ReduxProvider>
      </NextAuthProvider>
    </html>
  );
}
