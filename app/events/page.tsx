import { Metadata } from "next";
import EventsClientView from "@/components/EventsClientView";

export const metadata: Metadata = {
  title: "ค้นหาอีเวนต์นักพัฒนาทั้งหมด | DevMeet",
  description: "ค้นหาและกรองกิจกรรมสัมมนา เวิร์คช็อป งานคัดสรรเทคโนโลยี สำหรับนักพัฒนาซอฟต์แวร์",
};

interface EventsPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export default async function EventsPage({ searchParams }: EventsPageProps) {
  const resolvedSearchParams = await searchParams;
  const initialCategory = typeof resolvedSearchParams.category === "string" ? resolvedSearchParams.category : "All";
  const initialQuery = typeof resolvedSearchParams.search === "string" ? resolvedSearchParams.search : "";

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Page Header */}
      <div className="space-y-2 text-center sm:text-left border-b border-slate-200 pb-6">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
          รายการกิจกรรมและเวิร์คช็อปทั้งหมด
        </h1>
        <p className="text-slate-600 text-sm max-w-2xl">
          ค้นหาอีเวนต์ด้านซอฟต์แวร์ที่ตรงกับความสนใจของคุณ ลงทะเบียนง่ายและรวดเร็ว
        </p>
      </div>

      {/* Interactive Search & Filter Client Component */}
      <EventsClientView initialCategory={initialCategory} initialQuery={initialQuery} />
    </div>
  );
}
