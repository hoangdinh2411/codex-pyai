import type { Metadata } from "next";
import { Source_Sans_3 } from "next/font/google";
import "./globals.css";
import { CourseProvider } from "@/lib/progress";

const sourceSans = Source_Sans_3({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-source-sans",
});

export const metadata: Metadata = {
  title: "Codex of PyAI — Python for AI",
  description:
    "In this course you go from Python as a language to a machine learning model that someone else can use.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={sourceSans.variable} suppressHydrationWarning>
      <body className="min-h-screen antialiased">
        <CourseProvider>{children}</CourseProvider>
      </body>
    </html>
  );
}
