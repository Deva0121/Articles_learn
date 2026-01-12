import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/Sidebar";
import { RightSidebar } from "@/components/RightSidebar";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { cn } from "@/lib/utils";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Wealth Journal - Track & Share",
  description: "Track your trading performance and share your insights.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={cn(inter.variable, "font-sans bg-background text-foreground min-h-screen relative")}>
        <AnimatedBackground />
        <div className="flex min-h-screen relative z-0">
          <Sidebar />
          <main className="flex-1 border-r border-border min-w-0">
            {children}
          </main>
          <RightSidebar />
        </div>
      </body>
    </html>
  );
}
