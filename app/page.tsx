import Link from "next/link";
import EventCard from "@/components/EventCard";
import { getFeaturedEvents, CATEGORIES } from "@/lib/events";

export default function HomePage() {
  const featuredEvents = getFeaturedEvents();

  return (
    <div className="space-y-16 py-8">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-12 lg:p-16 text-center space-y-8 shadow-sm">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-200 text-blue-700 px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-blue-600 animate-pulse"></span>
            แพลตฟอร์มอีเวนต์สายนักพัฒนาอันดับ 1 ในไทย
          </div>

          {/* Heading */}
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight max-w-4xl mx-auto">
            เชื่อมต่อ เติบโต และอัปเดตทักษะเทคโนโลยีกับ{" "}
            <span className="text-blue-600">DevMeet</span>
          </h1>

          {/* Subtitle */}
          <p className="text-slate-600 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            แหล่งรวมงานสัมมนา เวิร์คช็อป และงานพบปะประจำปีสำหรับนักพัฒนาซอฟต์แวร์ AI, Next.js, Cloud Native, Go และ Cybersecurity ครบจบในที่เดียว
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-4 pt-2">
            <Link
              href="/events"
              className="inline-flex items-center justify-center px-6 py-3.5 text-base font-semibold text-white bg-blue-600 rounded-xl hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors shadow-sm"
            >
              ค้นหากิจกรรมทั้งหมด
              <svg className="w-5 h-5 ml-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </Link>
            <Link
              href="/about"
              className="inline-flex items-center justify-center px-6 py-3.5 text-base font-semibold text-slate-700 bg-slate-100 rounded-xl hover:bg-slate-200 transition-colors"
            >
              เกี่ยวกับ DevMeet
            </Link>
          </div>

          {/* Key metrics ticker */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-8 border-t border-slate-100 max-w-3xl mx-auto">
            <div>
              <span className="block text-2xl sm:text-3xl font-extrabold text-slate-900">50+</span>
              <span className="text-xs text-slate-500 font-medium">อีเวนต์ต่อปี</span>
            </div>
            <div>
              <span className="block text-2xl sm:text-3xl font-extrabold text-blue-600">12,000+</span>
              <span className="text-xs text-slate-500 font-medium">นักพัฒนาลงทะเบียน</span>
            </div>
            <div>
              <span className="block text-2xl sm:text-3xl font-extrabold text-slate-900">100+</span>
              <span className="text-xs text-slate-500 font-medium">วิทยากรระดับ Top</span>
            </div>
            <div>
              <span className="block text-2xl sm:text-3xl font-extrabold text-blue-600">98%</span>
              <span className="text-xs text-slate-500 font-medium">ความพึงพอใจผู้ร่วมงาน</span>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Events Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <div className="text-xs font-bold text-blue-600 uppercase tracking-wider mb-1">
              Top Picks
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              อีเวนต์ไฮไลต์ที่ไม่ควรพลาด
            </h2>
          </div>
          <Link
            href="/events"
            className="inline-flex items-center text-sm font-semibold text-blue-600 hover:text-blue-700 hover:underline gap-1"
          >
            ดูรายการทั้งหมด ({getFeaturedEvents().length}+ รายการ)
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {featuredEvents.map((event) => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>

      {/* Categories Grid Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold text-blue-400 uppercase tracking-wider">
              Explore by Topics
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              หมวดหมู่อีเวนต์ยอดนิยม
            </h2>
            <p className="text-slate-400 text-sm">
              เลือกสายงานเทคโนโลยีที่คุณสนใจ เพื่อเจาะลึกเฉพาะหัวข้อที่เหมาะกับเส้นทางการเติบโตของคุณ
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {CATEGORIES.map((category) => (
              <Link
                key={category}
                href={`/events?category=${encodeURIComponent(category)}`}
                className="bg-slate-800 hover:bg-blue-600 text-slate-200 hover:text-white p-5 rounded-2xl border border-slate-700 transition-all text-center space-y-2 group block"
              >
                <div className="font-bold text-base group-hover:scale-105 transition-transform">
                  {category}
                </div>
                <span className="text-[11px] text-slate-400 group-hover:text-blue-100">
                  ดูอีเวนต์ในหมวดนี้ →
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why DevMeet Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            ทำไมต้องร่วมงานสัมมนากับ DevMeet?
          </h2>
          <p className="text-slate-600 text-sm">
            เราคัดสรรกิจกรรมคุณภาพสูง ตอบโจทย์นักพัฒนายุคใหม่ทั้งด้านทฤษฎีและการลงมือทำจริง
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-3">
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center font-bold">
              01
            </div>
            <h3 className="text-lg font-bold text-slate-900">วิทยากรผู้เชี่ยวชาญตัวจริง</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              เรียนรู้ตรงจาก Lead Architecture และ Tech Lead จากบริษัทเทคโนโลยีระดับประเทศและระดับโลก
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-3">
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center font-bold">
              02
            </div>
            <h3 className="text-lg font-bold text-slate-900">เวิร์คช็อปเน้นปฏิบัติจริง</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              ไม่ใช่แค่การฟังบรรยาย แต่คุณจะได้ลงมือเขียนโค้ดและสร้างโปรเจกต์จริงไปพร้อมกับผู้สอน
            </p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-3">
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center font-bold">
              03
            </div>
            <h3 className="text-lg font-bold text-slate-900">ขยายเครือข่ายความสัมพันธ์</h3>
            <p className="text-slate-600 text-sm leading-relaxed">
              พบปะแลกเปลี่ยนไอเดียกับเพื่อนนับร้อยในแวดวงเดียวกัน เปิดโอกาสต่อยอดอาชีพและธุรกิจ
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
