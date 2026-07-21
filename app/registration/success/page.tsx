import { Metadata } from "next";
import { Suspense } from "react";
import RegistrationSuccessView from "@/components/RegistrationSuccessView";

export const metadata: Metadata = {
  title: "ยืนยันการลงทะเบียนสำเร็จ | DevMeet",
  description: "รายละเอียดและตั๋วยืนยันการเข้าร่วมงานกิจกรรม DevMeet",
};

export default function RegistrationSuccessPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Suspense
        fallback={
          <div className="py-16 text-center text-slate-500">
            <svg className="animate-spin w-8 h-8 mx-auto text-blue-600 mb-2" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span>กำลังตระเตรียมข้อมูลตั๋วของคุณ...</span>
          </div>
        }
      >
        <RegistrationSuccessView />
      </Suspense>
    </div>
  );
}
