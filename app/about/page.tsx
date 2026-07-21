import { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "เกี่ยวกับเรา | DevMeet",
  description: "ทำความรู้จักกับ DevMeet แพลตฟอร์มศูนย์กลางการจัดงานสัมมนาและเวิร์คช็อปสำหรับนักพัฒนาซอฟต์แวร์",
};

export default function AboutPage() {
  const teamMembers = [
    {
      name: "ธีรเดช วิวัฒนกุล",
      role: "Founder & Community Lead",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300&auto=format&fit=crop",
      bio: "อดีต Senior Software Engineer ผู้มีความหลงใหลในการสร้าง Developer Community ในประเทศไทย",
    },
    {
      name: "ณิชารีย์ สุขอนันต์",
      role: "Head of Event Operations",
      avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=300&auto=format&fit=crop",
      bio: "ผู้เชี่ยวชาญการจัดงาน Tech Conference และการประสานงานกับ Speaker ระดับท็อปของวงการ",
    },
    {
      name: "ชินดนัย กิตติคุณ",
      role: "Platform Lead Architect",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop",
      bio: "วิศวกรซอฟต์แวร์ผู้อยู่เบื้องหลังโครงสร้างระบบ DevMeet ที่รองรับการใช้งานจากนักพัฒนานับหมื่นคน",
    },
  ];

  return (
    <div className="py-10 space-y-16">
      {/* Hero Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border border-slate-200 p-8 sm:p-12 text-center space-y-4 shadow-sm">
          <span className="text-xs font-bold text-blue-600 uppercase tracking-widest">
            About DevMeet Platform
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-slate-900 tracking-tight">
            สร้างสรรค์พื้นที่แห่งการเรียนรู้เพื่อ <span className="text-blue-600">Developer</span> ทุกคน
          </h1>
          <p className="text-slate-600 text-base sm:text-lg max-w-3xl mx-auto leading-relaxed">
            DevMeet ก่อตั้งขึ้นด้วยความตั้งใจที่จะเชื่อมโยงเหล่านักพัฒนา วิทยากร และองค์กรเทคโนโลยีเข้าด้วยกัน ผ่านการแบ่งปันความรู้ ความเชี่ยวชาญ และประสบการณ์จริงจากหน้างาน
          </p>
        </div>
      </section>

      {/* Mission & Vision Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-slate-900 text-white rounded-3xl p-8 space-y-4">
            <div className="w-12 h-12 bg-blue-600 text-white rounded-xl flex items-center justify-center font-bold text-xl">
              M
            </div>
            <h2 className="text-2xl font-bold text-white">พันธกิจของเรา (Mission)</h2>
            <p className="text-slate-300 text-sm leading-relaxed">
              ยกระดับมาตรฐานทักษะซอฟต์แวร์ของนักพัฒนาในไทย โดยการสนับสนุนงานสัมมนาคุณภาพสูงที่จับต้องได้ นำเสนอเนื้อหาทันสมัย และสร้างโอกาสการเรียนรู้ใหม่ๆ ที่นำไปใช้งานได้จริง
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-3xl p-8 space-y-4 shadow-sm">
            <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center font-bold text-xl">
              V
            </div>
            <h2 className="text-2xl font-bold text-slate-900">วิสัยทัศน์ (Vision)</h2>
            <p className="text-slate-600 text-sm leading-relaxed">
              เป็นศูนย์กลาง Hub ของการแลกเปลี่ยนความรู้ด้านเทคโนโลยีชั้นนำในเอเชียตะวันออกเฉียงใต้ ที่ซึ่งนักพัฒนาทุกคนสามารถค้นพบโอกาสและพันธมิตรในการเติบโตในสายอาชีพ
            </p>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            ค่านิยมหลักของ DevMeet (Core Values)
          </h2>
          <p className="text-slate-600 text-sm">
            หลักการที่เรายึดถือในการดำเนินงานและการจัดกิจกรรมทุกครั้ง
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-2">
            <h3 className="text-base font-bold text-blue-600">1. Community First</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              เน้นความต้องการของผู้เข้าร่วมและชุมชนนักพัฒนาเป็นศูนย์กลางในการคัดเลือกหัวข้อสัมมนา
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-2">
            <h3 className="text-base font-bold text-blue-600">2. Practical Knowledge</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              ทุก Session ต้องมอบความรู้ที่นำไปปรับใช้ในงานจริงได้ทันที โดยไม่มีเนื้อหาที่เป็นเพียงทฤษฎีลอยๆ
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-2">
            <h3 className="text-base font-bold text-blue-600">3. Inclusivity & Respect</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              ต้อนรับนักพัฒนาทุกระดับ ตั้งแต่ผู้เริ่มต้นฝึกเขียนโค้ดไปจนถึง Senior Architecture
            </p>
          </div>
          <div className="bg-white p-6 rounded-2xl border border-slate-200 space-y-2">
            <h3 className="text-base font-bold text-blue-600">4. Continuous Innovation</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              อัปเดตเครื่องมือและเทคโนโลยีใหม่ๆ อยู่เสมอ ไม่ว่าจะเป็น AI, Cloud Native หรือ Modern Web
            </p>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            ทีมงานผู้อยู่เบื้องหลัง DevMeet
          </h2>
          <p className="text-slate-600 text-sm">
            ทีมงานและผู้ร่วมจัดงานที่มุ่งมั่นขับเคลื่อนวงการไอทีไทย
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {teamMembers.map((member, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-slate-200 p-6 text-center space-y-4 shadow-sm"
            >
              <div className="relative w-24 h-24 rounded-full overflow-hidden mx-auto bg-slate-100 border-2 border-blue-500">
                <Image
                  src={member.avatar}
                  alt={member.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">{member.name}</h3>
                <span className="text-xs font-semibold text-blue-600">{member.role}</span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">{member.bio}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Partner CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-blue-600 text-white rounded-3xl p-8 sm:p-12 text-center space-y-6">
          <h2 className="text-2xl sm:text-3xl font-extrabold">
            ต้องการจัดงานสัมมนาหรือร่วมเป็นพาร์ทเนอร์?
          </h2>
          <p className="text-blue-100 text-sm max-w-xl mx-auto leading-relaxed">
            เรายินดีร่วมงานกับองค์กรและวิทยากรที่ต้องการแบ่งปันความรู้ ให้ DevMeet ช่วยดูแลการประชาสัมพันธ์และระบบลงทะเบียนของคุณ
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-6 py-3 bg-white text-blue-600 font-bold text-sm rounded-xl hover:bg-blue-50 transition-colors shadow-sm"
          >
            ติดต่อทีมงานจัดงาน
          </Link>
        </div>
      </section>
    </div>
  );
}
