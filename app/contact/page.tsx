import { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "ติดต่อเรา | DevMeet",
  description: "สอบถามข้อมูลกิจกรรม เสนอจัดงานสัมมนา หรือติดต่อทีมงาน DevMeet",
};

export default function ContactPage() {
  const faqs = [
    {
      q: "หากต้องการยกเลิกการลงทะเบียน ต้องทำอย่างไร?",
      a: "คุณสามารถส่งอีเมลแจ้งรหัสลงทะเบียน Ticket ID มาที่ support@devmeet.io ก่อนวันงานอย่างน้อย 3 วัน เพื่อลบรายชื่อและคืนที่นั่งให้ท่านอื่น",
    },
    {
      q: "มีใบรับรองการเข้าร่วมงาน (Certificate of Attendance) ให้หรือไม่?",
      a: "สำหรับงานสัมมนาและเวิร์คช็อปประเภท Paid Workshop หรือ Certified Session ทางระบบจะจัดส่ง E-Certificate ไปยังอีเมลของคุณหลังจบกิจกรรม",
    },
    {
      q: "ต้องการเป็นวิทยากรบรรยายกับ DevMeet ทำอย่างไร?",
      a: "สามารถกรอกแบบฟอร์มติดต่อด้านข้าง โดยเลือกหัวข้อเรื่อง 'เสนอตัวเป็นวิทยากร' พร้อมแนบประวัติและหัวข้อที่ต้องการบรรยาย",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-12">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto space-y-2 border-b border-slate-200 pb-8">
        <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">
          ติดต่อทีมงาน DevMeet
        </h1>
        <p className="text-slate-600 text-sm">
          หากมีคำถามเกี่ยวกับการลงทะเบียน ข้อเสนอแนะ หรือต้องการสอบถามเรื่องการเป็นสปอนเซอร์ ยินดีให้คำปรึกษาตลอดเวลา
        </p>
      </div>

      {/* Main Grid: Contact Info + Contact Form */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Contact Info Sidebar */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 space-y-6 shadow-sm">
            <h2 className="text-lg font-bold text-slate-900 border-b border-slate-100 pb-3">
              ช่องทางการติดต่อ
            </h2>

            <div className="space-y-4 text-sm text-slate-600">
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <span className="block font-semibold text-slate-900">อีเมลสนับสนุน</span>
                  <span className="text-slate-600 text-xs">contact@devmeet.io</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <span className="block font-semibold text-slate-900">โทรศัพท์</span>
                  <span className="text-slate-600 text-xs">02-123-4567 (จันทร์ - ศุกร์)</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-9 h-9 bg-blue-50 text-blue-600 rounded-lg flex items-center justify-center shrink-0">
                  <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <span className="block font-semibold text-slate-900">ที่ตั้งสำนักงาน</span>
                  <span className="text-slate-600 text-xs">
                    อาคาร True Digital Park ชั้น 6 ถนนสุขุมวิท 101 แขวงบางนา เขตบางนา กรุงเทพมหานคร 10260
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Contact Form Container (2 cols) */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm space-y-6">
            <h2 className="text-xl font-bold text-slate-900 border-b border-slate-100 pb-3">
              ส่งข้อความสอบถาม
            </h2>
            <ContactForm />
          </div>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 space-y-6 shadow-sm">
        <h2 className="text-xl font-bold text-slate-900 border-b border-slate-100 pb-3">
          คำถามที่พบบ่อย (Frequently Asked Questions)
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-slate-50 p-5 rounded-xl border border-slate-100 space-y-2">
              <h3 className="text-sm font-bold text-slate-900">{faq.q}</h3>
              <p className="text-xs text-slate-600 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
