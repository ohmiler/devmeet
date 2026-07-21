import { Metadata } from "next";
import Link from "next/link";
import { getEventById } from "@/lib/events";
import RegistrationForm from "@/components/RegistrationForm";

interface EventRegisterPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: EventRegisterPageProps): Promise<Metadata> {
  const { id } = await params;
  const event = getEventById(id);

  if (!event) {
    return { title: "ลงทะเบียนเข้าร่วมกิจกรรม | DevMeet" };
  }

  return {
    title: `แบบฟอร์มลงทะเบียน: ${event.title} | DevMeet`,
    description: `ลงทะเบียนเข้าร่วมกิจกรรม ${event.title}`,
  };
}

export default async function EventRegisterPage({ params }: EventRegisterPageProps) {
  const { id } = await params;
  const event = getEventById(id);

  if (!event) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-4">
        <h1 className="text-2xl font-bold text-slate-900">ไม่พบกิจกรรมที่ระบุ</h1>
        <p className="text-slate-600 text-sm">
          โปรดตรวจสอบลิงก์กิจกรรมอีกครั้ง หรือเลือกลงทะเบียนจากรายการอีเวนต์ปัจจุบัน
        </p>
        <Link
          href="/events"
          className="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
        >
          กลับไปยังหน้ารายการอีเวนต์
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Back link */}
      <div>
        <Link
          href={`/events/${event.id}`}
          className="inline-flex items-center text-xs font-semibold text-slate-500 hover:text-blue-600 gap-1"
        >
          ← กลับไปยังรายละเอียดกิจกรรม
        </Link>
      </div>

      {/* Header Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-4 shadow-sm">
        <div className="flex items-center gap-2">
          <span className="bg-blue-50 text-blue-600 text-xs font-semibold px-2.5 py-1 rounded-md">
            {event.category}
          </span>
          <span className="text-xs text-slate-500">• {event.date} ({event.time})</span>
        </div>
        <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
          ลงทะเบียนเข้าร่วม: {event.title}
        </h1>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600 pt-2 border-t border-slate-100">
          <div>
            <span className="font-semibold text-slate-700">สถานที่:</span> {event.location}
          </div>
          <div>
            <span className="font-semibold text-slate-700">ค่าลงทะเบียน:</span> {event.price}
          </div>
        </div>
      </div>

      {/* Form Container */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
        <h2 className="text-lg font-bold text-slate-900 mb-6 border-b border-slate-100 pb-3">
          กรอกข้อมูลผู้ลงทะเบียน
        </h2>
        <RegistrationForm event={event} />
      </div>
    </div>
  );
}
