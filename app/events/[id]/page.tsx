import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { getEventById, MOCK_EVENTS } from "@/lib/events";
import EventCard from "@/components/EventCard";

interface EventDetailPageProps {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: EventDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const event = getEventById(id);

  if (!event) {
    return {
      title: "ไม่พบกิจกรรม | DevMeet",
    };
  }

  return {
    title: `${event.title} | DevMeet`,
    description: event.shortDescription,
  };
}

export default async function EventDetailPage({ params }: EventDetailPageProps) {
  const { id } = await params;
  const event = getEventById(id);

  if (!event) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-6">
        <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto">
          <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900">
          ไม่พบรหัสกิจกรรมที่คุณต้องการ
        </h1>
        <p className="text-slate-600 text-sm max-w-md mx-auto">
          กิจกรรมที่คุณกำลังค้นหาอาจถูกยกเลิก หรือป้อนรหัส ID ไม่ถูกต้องใน URL
        </p>
        <Link
          href="/events"
          className="inline-flex items-center px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm rounded-lg transition-colors"
        >
          กลับไปยังหน้ารายการอีเวนต์ทั้งหมด
        </Link>
      </div>
    );
  }

  const relatedEvents = MOCK_EVENTS.filter(
    (e) => e.id !== event.id && e.category === event.category
  ).slice(0, 3);

  return (
    <div className="py-8 space-y-12">
      {/* Event Header Banner Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
          {/* Main Image */}
          <div className="relative h-64 sm:h-96 w-full bg-slate-900">
            <Image
              src={event.imageUrl}
              alt={event.title}
              fill
              priority
              className="object-cover opacity-95"
            />
            <div className="absolute top-4 left-4 flex gap-2">
              <span className="bg-blue-600 text-white font-semibold text-xs px-3 py-1.5 rounded-lg shadow-sm">
                {event.category}
              </span>
              <span className="bg-slate-900/90 text-white font-medium text-xs px-3 py-1.5 rounded-lg">
                {event.isOnline ? "Online Interactive" : "On-site Event"}
              </span>
            </div>
          </div>

          {/* Title & Core Meta */}
          <div className="p-6 sm:p-10 space-y-6">
            <div className="space-y-3">
              <div className="flex flex-wrap gap-2">
                {event.tags.map((tag) => (
                  <span
                    key={tag}
                    className="bg-slate-100 text-slate-700 text-xs font-medium px-2.5 py-1 rounded-md"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
              <h1 className="text-2xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
                {event.title}
              </h1>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                {event.shortDescription}
              </p>
            </div>

            {/* Event Quick Info Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 p-5 bg-slate-50 rounded-2xl border border-slate-200">
              <div className="space-y-1">
                <span className="text-xs text-slate-500 font-semibold uppercase">วันที่จัดงาน</span>
                <p className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                  <svg className="w-4 h-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  {event.date}
                </p>
              </div>

              <div className="space-y-1">
                <span className="text-xs text-slate-500 font-semibold uppercase">เวลา</span>
                <p className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                  <svg className="w-4 h-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  {event.time}
                </p>
              </div>

              <div className="space-y-1">
                <span className="text-xs text-slate-500 font-semibold uppercase">ค่าลงทะเบียน</span>
                <p className="text-sm font-bold text-slate-900">{event.price}</p>
              </div>

              <div className="space-y-1">
                <span className="text-xs text-slate-500 font-semibold uppercase">ที่นั่งว่าง</span>
                <p className="text-sm font-bold text-blue-600">
                  {event.availableSeats} / {event.totalSeats} ที่นั่ง
                </p>
              </div>
            </div>

            {/* Registration CTA Bar */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-slate-100">
              <div className="text-center sm:text-left">
                <span className="text-xs text-slate-500 block">สถานที่จัดงาน</span>
                <span className="text-sm font-bold text-slate-900">{event.location}</span>
              </div>
              <Link
                href={`/events/${event.id}/register`}
                className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-sm rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors shadow-sm"
              >
                ลงทะเบียนเข้าร่วมงานทันที →
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Details & Agenda Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left 2 Cols: Description & Agenda */}
          <div className="lg:col-span-2 space-y-8">
            {/* Detailed Overview */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-4">
              <h2 className="text-xl font-bold text-slate-900 border-b border-slate-100 pb-3">
                รายละเอียดกิจกรรมเพิ่มเติม
              </h2>
              <p className="text-slate-700 text-sm leading-relaxed whitespace-pre-line">
                {event.description}
              </p>
            </div>

            {/* Agenda Timeline */}
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6">
              <h2 className="text-xl font-bold text-slate-900 border-b border-slate-100 pb-3">
                กำหนดการจัดงาน (Event Agenda)
              </h2>
              <div className="space-y-4">
                {event.agenda.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex flex-col sm:flex-row gap-3 p-4 bg-slate-50 rounded-xl border border-slate-100"
                  >
                    <div className="w-32 shrink-0 font-bold text-xs text-blue-600 bg-blue-50 px-2.5 py-1 rounded-md self-start">
                      {item.time}
                    </div>
                    <div className="space-y-1 flex-grow">
                      <h3 className="text-sm font-bold text-slate-900">{item.title}</h3>
                      <p className="text-xs text-slate-600 leading-relaxed">{item.description}</p>
                      {item.speaker && (
                        <span className="inline-block text-[11px] font-semibold text-slate-500 pt-1">
                          วิทยากร: {item.speaker}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right 1 Col: Speakers Sidebar */}
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-6 sticky top-24">
              <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3">
                วิทยากรผู้บรรยาย (Featured Speakers)
              </h2>
              <div className="space-y-4">
                {event.speakers.map((speaker, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className="relative w-12 h-12 rounded-full overflow-hidden bg-slate-100 shrink-0 border border-slate-200">
                      <Image
                        src={speaker.avatar}
                        alt={speaker.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">{speaker.name}</h3>
                      <p className="text-xs text-slate-500">{speaker.role}</p>
                      <p className="text-[11px] font-semibold text-blue-600">{speaker.company}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-4 border-t border-slate-100">
                <Link
                  href={`/events/${event.id}/register`}
                  className="w-full inline-flex items-center justify-center px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl transition-colors text-center"
                >
                  ลงทะเบียนร่วมงานนี้
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Events Section */}
      {relatedEvents.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 border-t border-slate-200">
          <h2 className="text-xl font-bold text-slate-900 mb-6">
            กิจกรรมอื่นๆ ในหมวดหมู่ {event.category}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedEvents.map((relEvent) => (
              <EventCard key={relEvent.id} event={relEvent} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
