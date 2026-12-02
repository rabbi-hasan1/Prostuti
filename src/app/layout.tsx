import type { Metadata } from "next";
import { Inter, Geist_Mono, Noto_Sans_Bengali } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toast";
import { TooltipProvider } from "@/components/ui/tooltip";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const notoBangla = Noto_Sans_Bengali({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-bangla",
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Prostuti",
    template: "%s | Prostuti",
  },
  description:
    "Prostuti is an interactive learning platform where students can practice, take quizzes, and track their progress to prepare for exams with confidence.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${geistMono.variable} ${notoBangla.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col select-none">
        <TooltipProvider>
        {children}
        </TooltipProvider>
        <Toaster />
      </body>
    </html>
  );
}
