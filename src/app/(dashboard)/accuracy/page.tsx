import { PageHeader } from "@/components/common/page-header";

export default function AccuracyPage() {
  return (
    <div className="flex h-dvh w-full flex-col overflow-hidden bg-background">
      <PageHeader title="নির্ভুলতা" className="shrink-0" />
      <div className="flex-1 overflow-auto p-4">
        <p>Accuacy page content goes here.</p>
      </div>
    </div>
  );
}
