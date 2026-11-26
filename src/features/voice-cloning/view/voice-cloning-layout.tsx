import { PageHeader } from "@/components/common/page-header";

export function VoiceCloningLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-full min-h-0 flex-col overflow-hidden">
      <PageHeader title="Voice cloning" />
      {children}
    </div>
  );
};