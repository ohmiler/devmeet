"use client";

import { useState } from "react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const newErrors: { [key: string]: string } = {};

    if (!formData.name.trim()) {
      newErrors.name = "กรุณากรอกชื่อของคุณ";
    }

    if (!formData.email.trim()) {
      newErrors.email = "กรุณากรอกอีเมล";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "รูปแบบอีเมลไม่ถูกต้อง";
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "กรุณากรอกหัวข้อเรื่อง";
    }

    if (!formData.message.trim()) {
      newErrors.message = "กรุณากรอกข้อความสอบถาม";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 500);
  };

  if (submitted) {
    return (
      <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-8 text-center space-y-4">
        <div className="w-14 h-14 bg-emerald-600 text-white rounded-full flex items-center justify-center mx-auto">
          <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h3 className="text-xl font-bold text-slate-900">
          ส่งข้อความเรียบร้อยแล้ว!
        </h3>
        <p className="text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
          ขอบคุณที่ติดต่อทีมงาน DevMeet เราได้รับข้อความของคุณแล้ว และจะติดต่อกลับไปยังอีเมล{" "}
          <strong className="text-slate-900">{formData.email}</strong> ภายใน 24 ชั่วโมง
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setFormData({ name: "", email: "", subject: "", message: "" });
          }}
          className="inline-flex items-center px-4 py-2 text-xs font-semibold text-emerald-800 bg-emerald-100 hover:bg-emerald-200 rounded-lg transition-colors mt-2"
        >
          ส่งข้อความเพิ่มเติม
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {/* Name */}
      <div>
        <label htmlFor="contact-name" className="block text-sm font-medium text-slate-700 mb-1">
          ชื่อผู้ติดต่อ <span className="text-red-500">*</span>
        </label>
        <input
          id="contact-name"
          type="text"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          placeholder="ชื่อของคุณ"
          aria-invalid={!!errors.name}
          className={`w-full px-4 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 transition-colors ${
            errors.name
              ? "border-red-500 bg-red-50/50 focus:ring-red-500"
              : "border-slate-300 bg-white focus:ring-blue-500 focus:border-blue-500"
          }`}
        />
        {errors.name && (
          <p className="mt-1 text-xs text-red-600 font-medium">{errors.name}</p>
        )}
      </div>

      {/* Email */}
      <div>
        <label htmlFor="contact-email" className="block text-sm font-medium text-slate-700 mb-1">
          อีเมลตอบกลับ <span className="text-red-500">*</span>
        </label>
        <input
          id="contact-email"
          type="email"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          placeholder="email@example.com"
          aria-invalid={!!errors.email}
          className={`w-full px-4 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 transition-colors ${
            errors.email
              ? "border-red-500 bg-red-50/50 focus:ring-red-500"
              : "border-slate-300 bg-white focus:ring-blue-500 focus:border-blue-500"
          }`}
        />
        {errors.email && (
          <p className="mt-1 text-xs text-red-600 font-medium">{errors.email}</p>
        )}
      </div>

      {/* Subject */}
      <div>
        <label htmlFor="contact-subject" className="block text-sm font-medium text-slate-700 mb-1">
          หัวข้อเรื่อง <span className="text-red-500">*</span>
        </label>
        <input
          id="contact-subject"
          type="text"
          value={formData.subject}
          onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
          placeholder="เช่น สอบถามการลงทะเบียนอีเวนต์ หรือ เสนอจัดอีเวนต์"
          aria-invalid={!!errors.subject}
          className={`w-full px-4 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 transition-colors ${
            errors.subject
              ? "border-red-500 bg-red-50/50 focus:ring-red-500"
              : "border-slate-300 bg-white focus:ring-blue-500 focus:border-blue-500"
          }`}
        />
        {errors.subject && (
          <p className="mt-1 text-xs text-red-600 font-medium">{errors.subject}</p>
        )}
      </div>

      {/* Message */}
      <div>
        <label htmlFor="contact-message" className="block text-sm font-medium text-slate-700 mb-1">
          ข้อความ <span className="text-red-500">*</span>
        </label>
        <textarea
          id="contact-message"
          rows={4}
          value={formData.message}
          onChange={(e) => setFormData({ ...formData, message: e.target.value })}
          placeholder="รายละเอียดคำถามหรือข้อเสนอแนะ..."
          aria-invalid={!!errors.message}
          className={`w-full px-4 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 transition-colors ${
            errors.message
              ? "border-red-500 bg-red-50/50 focus:ring-red-500"
              : "border-slate-300 bg-white focus:ring-blue-500 focus:border-blue-500"
          }`}
        />
        {errors.message && (
          <p className="mt-1 text-xs text-red-600 font-medium">{errors.message}</p>
        )}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-medium text-sm rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors shadow-sm disabled:opacity-50"
      >
        {isSubmitting ? "กำลังส่งข้อความ..." : "ส่งข้อความถึงทีมงาน"}
      </button>
    </form>
  );
}
