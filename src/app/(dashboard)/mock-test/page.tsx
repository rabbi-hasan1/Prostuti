import { PageHeader } from "@/components/common/page-header";
export default function MockTestPage() {
  return (
    <div className="flex h-dvh w-full flex-col overflow-hidden bg-background">
      <PageHeader title="মক পরীক্ষা" className="shrink-0" />
      <div className="flex-1 overflow-auto p-4">
        <p>Mock Test content goes here.</p>
      </div>
    </div>
  );
}
