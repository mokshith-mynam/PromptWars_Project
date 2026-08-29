import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import AnimatedBackground from "@/components/AnimatedBackground";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "EventPlatform — Smart Event Management",
  description: "Unified real-time platform for hackathons, conferences, and tech fests.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-background text-foreground flex flex-col`}
      >
        {/* Full-page animated background — sits behind all content */}
        <AnimatedBackground />

        {/* Navbar — above background, below modals */}
        <header className="sticky top-0 z-50 w-full border-b border-white/5 bg-background/40 backdrop-blur-xl supports-[backdrop-filter]:bg-background/30">
          <div className="container mx-auto flex h-16 items-center justify-between px-4">
            {/* Brand */}
            <a href="/" aria-label="Go to homepage" className="flex gap-2 items-center font-bold text-xl tracking-tight group">
              <span className="text-primary group-hover:scale-110 transition-transform inline-block" aria-hidden="true">✦</span>
              <span className="bg-gradient-to-r from-primary to-purple-300 bg-clip-text text-transparent">
                EventPlatform
              </span>
            </a>

            {/* Nav links */}
            <nav aria-label="Main Navigation" className="flex gap-6 text-sm font-medium">
              {[
                { href: "/dashboard", label: "Dashboard" },
                { href: "/judging",   label: "Judging"   },
                { href: "/leaderboard", label: "Leaderboard" },
                { href: "/organizer", label: "Organizer" },
              ].map(({ href, label }) => (
                <a
                  key={href}
                  href={href}
                  aria-label={`Navigate to ${label}`}
                  className="relative text-muted-foreground transition-colors hover:text-primary group"
                >
                  {label}
                  {/* Animated underline */}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-primary transition-all duration-300 group-hover:w-full" aria-hidden="true" />
                </a>
              ))}
            </nav>
          </div>
        </header>

        {/* Page content — above background */}
        <main className="relative z-10 flex flex-1 flex-col mx-auto w-full container">
          {children}
        </main>
      </body>
    </html>
  );
}
