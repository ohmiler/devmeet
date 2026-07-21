"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Event, RegistrationRecord } from "@/types/event";

interface RegistrationFormProps {
  event: Event;
}

interface FormErrors {
  fullName?: string;
  email?: string;
  phone?: string;
  experienceLevel?: string;
  agreedToTerms?: string;
}

export default function RegistrationForm({ event }: RegistrationFormProps) {
  const router = useRouter();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    experienceLevel: "Intermediate" as "Beginner" | "Intermediate" | "Advanced" | "Senior/Lead",
    agreedToTerms: false,
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = "กรุณากรอกชื่อ-นามสกุล";
    }

    if (!formData.email.trim()) {
      newErrors.email = "กรุณากรอกอีเมล";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "รูปแบบอีเมลไม่ถูกต้อง (เช่น example@domain.com)";
    }

    if (!formData.phone.trim()) {
      newErrors.phone = "กรุณากรอกหมายเลขโทรศัพท์";
    } else if (!/^[0-9\-\+\s]{9,15}$/.test(formData.phone.trim())) {
      newErrors.phone = "หมายเลขโทรศัพท์ต้องเป็นตัวเลข 9-10 หลัก";
    }

    if (!formData.agreedToTerms) {
      newErrors.agreedToTerms = "กรุณายอมรับข้อตกลงและเงื่อนไขการลงทะเบียน";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    setIsSubmitting(true);

    const registrationId = `DEV-${Date.now().toString(36).toUpperCase()}-${Math.floor(
      1000 + Math.random() * 9000
    )}`;

    const registrationRecord: RegistrationRecord = {
      registrationId,
      eventId: event.id,
      eventTitle: event.title,
      fullName: formData.fullName.trim(),
      email: formData.email.trim(),
      phone: formData.phone.trim(),
      experienceLevel: formData.experienceLevel,
      agreedToTerms: formData.agreedToTerms,
      registeredAt: new Date().toISOString(),
    };

    try {
      localStorage.setItem("devmeet_last_registration", JSON.stringify(registrationRecord));
    } catch (err) {
      console.error("Failed to save registration to localStorage:", err);
    }

    setTimeout(() => {
      setIsSubmitting(false);
      router.push(`/registration/success?id=${registrationId}`);
    }, 400);
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-6">
      {/* Full Name */}
      <div>
        <label htmlFor="fullName" className="block text-sm font-medium text-slate-700 mb-1">
          ชื่อ-นามสกุล <span className="text-red-500">*</span>
        </label>
        <input
          id="fullName"
          name="fullName"
          type="text"
          value={formData.fullName}
          onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
          placeholder="เช่น สมชาย ใจดี"
          aria-invalid={!!errors.fullName}
          aria-describedby={errors.fullName ? "fullName-error" : undefined}
          className={`w-full px-4 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 transition-colors ${
            errors.fullName
              ? "border-red-500 bg-red-50/50 focus:ring-red-500"
              : "border-slate-300 bg-white focus:ring-blue-500 focus:border-blue-500"
          }`}
        />
        {errors.fullName && (
          <p id="fullName-error" className="mt-1 text-xs text-red-600 font-medium">
            {errors.fullName}
          </p>
        )}
      </div>

      {/* Email */}
      <div>
        <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">
          อีเมล <span className="text-red-500">*</span>
        </label>
        <input
          id="email"
          name="email"
          type="email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          placeholder="เช่น somchai@example.com"
          aria-invalid={!!errors.email}
          aria-describedby={errors.email ? "email-error" : undefined}
          className={`w-full px-4 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 transition-colors ${
            errors.email
              ? "border-red-500 bg-red-50/50 focus:ring-red-500"
              : "border-slate-300 bg-white focus:ring-blue-500 focus:border-blue-500"
          }`}
        />
        {errors.email && (
          <p id="email-error" className="mt-1 text-xs text-red-600 font-medium">
            {errors.email}
          </p>
        )}
      </div>

      {/* Phone Number */}
      <div>
        <label htmlFor="phone" className="block text-sm font-medium text-slate-700 mb-1">
          หมายเลขโทรศัพท์ <span className="text-red-500">*</span>
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          value={formData.phone}
          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
          placeholder="เช่น 0812345678"
          aria-invalid={!!errors.phone}
          aria-describedby={errors.phone ? "phone-error" : undefined}
          className={`w-full px-4 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 transition-colors ${
            errors.phone
              ? "border-red-500 bg-red-50/50 focus:ring-red-500"
              : "border-slate-300 bg-white focus:ring-blue-500 focus:border-blue-500"
          }`}
        />
        {errors.phone && (
          <p id="phone-error" className="mt-1 text-xs text-red-600 font-medium">
            {errors.phone}
          </p>
        )}
      </div>

      {/* Experience Level */}
      <div>
        <label htmlFor="experienceLevel" className="block text-sm font-medium text-slate-700 mb-1">
          ระดับประสบการณ์ <span className="text-red-500">*</span>
        </label>
        <select
          id="experienceLevel"
          name="experienceLevel"
          value={formData.experienceLevel}
          onChange={(e) =>
            setFormData({
              ...formData,
              experienceLevel: e.target.value as "Beginner" | "Intermediate" | "Advanced" | "Senior/Lead",
            })
          }
          className="w-full px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        >
          <option value="Beginner">Beginner (ผู้เริ่มต้น / มือใหม่)</option>
          <option value="Intermediate">Intermediate (ระดับปานกลาง 1-3 ปี)</option>
          <option value="Advanced">Advanced (ระดับสูง 3-5 ปี)</option>
          <option value="Senior/Lead">Senior / Tech Lead (ประสบการณ์ 5+ ปีขึ้นไป)</option>
        </select>
      </div>

      {/* Agreement Checkbox */}
      <div className="pt-2">
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            id="agreedToTerms"
            name="agreedToTerms"
            checked={formData.agreedToTerms}
            onChange={(e) => setFormData({ ...formData, agreedToTerms: e.target.checked })}
            className="mt-1 w-4 h-4 text-blue-600 rounded border-slate-300 focus:ring-blue-500"
          />
          <span className="text-xs text-slate-600 leading-relaxed">
            ฉันยอมรับข้อตกลงและยินยอมให้ DevMeet บันทึกข้อมูลเพื่อใช้ในการยืนยันสิทธิ์เข้าร่วมงานและจัดส่งข่าวสารอีเวนต์ <span className="text-red-500">*</span>
          </span>
        </label>
        {errors.agreedToTerms && (
          <p className="mt-1 text-xs text-red-600 font-medium">
            {errors.agreedToTerms}
          </p>
        )}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full py-3.5 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 transition-colors shadow-sm flex items-center justify-center gap-2"
      >
        {isSubmitting ? (
          <>
            <svg className="animate-spin w-4 h-4 text-white" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            <span>กำลังยืนยันการลงทะเบียน...</span>
          </>
        ) : (
          <span>ยืนยันลงทะเบียนเข้าร่วมงาน</span>
        )}
      </button>
    </form>
  );
}
