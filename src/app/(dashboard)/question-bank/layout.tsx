
import { QuestionBankhLayout } from "@/features/question-bank/views/question-bank-layout";
import { Metadata } from "next";
export const metadata: Metadata = {
  title:"Question Bank",
  description:"Browse university admission question banks, practice past papers, and prepare for entrance exams."
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <main>
      <QuestionBankhLayout>{children}</QuestionBankhLayout>
    </main>
  );
}