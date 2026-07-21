"use client";

import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { getEventById, MOCK_EVENTS } from "@/lib/events";
import { RegistrationRecord } from "@/types/event";

export default function RegistrationSuccessView() {
  const searchParams = useSearchParams();
  const registrationIdParam = searchParams.get("id");

  const [record] = useState<RegistrationRecord | null>(() => {
    if (typeof window === "undefined") return null;
    try {
      const storedData = localStorage.getItem("devmeet_last_registration");
      return storedData ? (JSON.parse(storedData) as RegistrationRecord) : null;
    } catch {
      return null;
    }
  });

  const defaultEvent = MOCK_EVENTS[0];
  const activeEvent = record?.eventId
    ? getEventById(record.eventId) || defaultEvent
    : defaultEvent;

  const displayTicketId = record?.registrationId || registrationIdParam || "DEV-2026-CONFIRMED";
  const displayName = record?.fullName || "สมชาย ใจดี";
  const displayEmail = record?.email || "somchai.test@example.com";
  const displayPhone = record?.phone || "0812345678";
  const displayExp = record?.experienceLevel || "Beginner";

  return (
    <div className="max-w-2xl mx-auto bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      {/* Top Banner Status */}
      <div className="bg-blue-600 text-white p-6 sm:p-8 text-center">
        <div className="w-16 h-16 bg-white text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm">
          <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight mb-2">
          ลงทะเบียนสำเร็จเรียบร้อย!
        </h1>
        <p className="text-blue-100 text-sm max-w-md mx-auto">
          ขอบคุณที่ร่วมเป็นส่วนหนึ่งกับ DevMeet เราได้บันทึกข้อมูลการลงทะเบียนของคุณเข้าสู่ระบบแล้ว
        </p>
      </div>

      {/* Ticket Details Body */}
      <div className="p-6 sm:p-8 space-y-6">
        {/* Registration Code Badge */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <div>
            <span className="block text-xs font-semibold uppercase tracking-wider text-slate-500">
              รหัสลงทะเบียน (Registration Ticket ID)
            </span>
            <span className="text-lg font-mono font-bold text-blue-600">
              {displayTicketId}
            </span>
          </div>
          <span className="bg-emerald-100 text-emerald-800 text-xs font-semibold px-3 py-1.5 rounded-full">
            สถานะ: ยืนยันแล้ว
          </span>
        </div>

        {/* Event Info */}
        <div className="space-y-4 pt-2 border-t border-slate-100">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400">
            รายละเอียดกิจกรรม
          </h2>
          <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
            <h3 className="text-base font-bold text-slate-900">
              {activeEvent.title}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-600 pt-2">
              <div>
                <span className="font-semibold text-slate-700">วันที่:</span> {activeEvent.date}
              </div>
              <div>
                <span className="font-semibold text-slate-700">เวลา:</span> {activeEvent.time}
              </div>
              <div className="sm:col-span-2">
                <span className="font-semibold text-slate-700">สถานที่:</span> {activeEvent.location}
              </div>
            </div>
          </div>
        </div>

        {/* Participant Info */}
        <div className="space-y-4 pt-2 border-t border-slate-100">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400">
            ข้อมูลผู้ลงทะเบียน
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm bg-white border border-slate-200 p-4 rounded-xl">
            <div>
              <span className="block text-xs text-slate-500">ชื่อ-นามสกุล</span>
              <span className="font-semibold text-slate-800">{displayName}</span>
            </div>
            <div>
              <span className="block text-xs text-slate-500">อีเมล</span>
              <span className="font-semibold text-slate-800">{displayEmail}</span>
            </div>
            <div>
              <span className="block text-xs text-slate-500">เบอร์โทรศัพท์</span>
              <span className="font-semibold text-slate-800">{displayPhone}</span>
            </div>
            <div>
              <span className="block text-xs text-slate-500">ระดับประสบการณ์</span>
              <span className="font-semibold text-slate-800">{displayExp}</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/events"
            className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors shadow-sm"
          >
            ค้นหากิจกรรมอื่นๆ ต่อ
          </Link>
          <Link
            href={`/events/${activeEvent.id}`}
            className="inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-slate-700 bg-slate-100 rounded-lg hover:bg-slate-200 transition-colors"
          >
            กลับไปยังหน้ากิจกรรม
          </Link>
        </div>
      </div>
    </div>
  );
}
