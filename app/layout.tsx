import type { Metadata } from "next";
import { ClerkProvider } from "@clerk/nextjs";
import { Noto_Sans, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";

const notoSans = Noto_Sans({
  variable: "--font-noto",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const notoSansDevanagari = Noto_Sans_Devanagari({
  variable: "--font-devanagari",
  subsets: ["devanagari"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "AI Guruji | Ask, Learn, Build",
  description:
    "AI Guruji is a clear, practical AI assistant for everyday questions, study, writing, planning, and technology work across India.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <ClerkProvider
      signInUrl="/sign-in"
      signUpUrl="/sign-up"
      signInFallbackRedirectUrl="/dashboard"
      signUpFallbackRedirectUrl="/dashboard"
    >
      <html
        lang="en"
        className={`${notoSans.variable} ${notoSansDevanagari.variable} h-full antialiased scroll-smooth`}
      >
        <body className="min-h-full flex flex-col bg-background text-foreground font-sans selection:bg-accent/20 selection:text-navy-deep">
          {children}
        </body>
      </html>
    </ClerkProvider>
  );
}
