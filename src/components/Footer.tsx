import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand Col */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold text-lg">
                DM
              </div>
              <span className="text-xl font-extrabold text-white tracking-tight">
                Dev<span className="text-blue-500">Meet</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              ศูนย์รวมงานสัมมนา เวิร์คช็อป และมิตติ้งสำหรับนักพัฒนาซอฟต์แวร์แห่งแรกในไทย ค้นพบและลงทะเบียนเข้าร่วมกิจกรรมเทคโนโลยีชั้นนำได้อย่างง่ายดาย
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              การนำทาง
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-blue-400 transition-colors">
                  หน้าแรก
                </Link>
              </li>
              <li>
                <Link href="/events" className="hover:text-blue-400 transition-colors">
                  รายการอีเวนต์ทั้งหมด
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-blue-400 transition-colors">
                  เกี่ยวกับ DevMeet
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-blue-400 transition-colors">
                  ติดต่อเรา
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              หมวดหมู่อีเวนต์
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li>
                <Link href="/events?category=Frontend" className="hover:text-blue-400 transition-colors">
                  Frontend Development
                </Link>
              </li>
              <li>
                <Link href="/events?category=Backend" className="hover:text-blue-400 transition-colors">
                  Backend & Cloud
                </Link>
              </li>
              <li>
                <Link href="/events?category=AI+%26+ML" className="hover:text-blue-400 transition-colors">
                  AI & Machine Learning
                </Link>
              </li>
              <li>
                <Link href="/events?category=Cybersecurity" className="hover:text-blue-400 transition-colors">
                  Cybersecurity
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Support */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              ติดต่อและสนับสนุน
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-400">
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                <span>contact@devmeet.io</span>
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                <span>True Digital Park, กรุงเทพฯ</span>
              </li>
              <li className="text-xs text-slate-500 pt-2">
                เปิดบริการจันทร์ - ศุกร์: 09:00 - 18:00 น.
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} DevMeet Platform. สงวนลิขสิทธิ์ทั้งหมด.</p>
          <div className="flex gap-6">
            <span className="hover:text-slate-400 cursor-pointer">นโยบายความเป็นส่วนตัว</span>
            <span className="hover:text-slate-400 cursor-pointer">ข้อกำหนดการใช้งาน</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
