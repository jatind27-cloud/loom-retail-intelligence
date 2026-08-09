import { PageTransition, Sidebar, Topbar } from "@/components/shell";

export default function OsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      <Sidebar />
      <div className="lg:pl-[248px]">
        <Topbar />
        <main className="px-5 py-6 lg:px-8 lg:py-8">
          <PageTransition>{children}</PageTransition>
        </main>
      </div>
    </div>
  );
}
