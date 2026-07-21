import Link from "next/link";
import Image from "next/image";
import { Event } from "@/types/event";

interface EventCardProps {
  event: Event;
}

export default function EventCard({ event }: EventCardProps) {
  const isSeatsLow = event.availableSeats > 0 && event.availableSeats <= 20;

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:border-blue-300 hover:shadow-md transition-all flex flex-col h-full group">
      {/* Image Banner */}
      <div className="relative h-48 w-full bg-slate-100 overflow-hidden">
        <Image
          src={event.imageUrl}
          alt={event.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {/* Category Badge */}
        <div className="absolute top-3 left-3 bg-blue-600 text-white text-xs font-semibold px-2.5 py-1 rounded-md shadow-sm">
          {event.category}
        </div>
        {/* Online / Venue Badge */}
        <div className="absolute top-3 right-3 bg-slate-900/90 text-white text-xs font-medium px-2.5 py-1 rounded-md">
          {event.isOnline ? "Online Live" : "On-site"}
        </div>
      </div>

      {/* Card Content */}
      <div className="p-5 flex flex-col flex-grow">
        {/* Meta Info */}
        <div className="flex flex-wrap items-center gap-y-1 gap-x-3 text-xs text-slate-500 mb-2">
          <div className="flex items-center gap-1 font-medium text-slate-700">
            <svg className="w-4 h-4 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span>{event.date}</span>
          </div>
          <span className="text-slate-300">•</span>
          <div className="flex items-center gap-1">
            <svg className="w-4 h-4 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span>{event.time}</span>
          </div>
        </div>

        {/* Title */}
        <h3 className="text-lg font-bold text-slate-900 line-clamp-2 mb-2 group-hover:text-blue-600 transition-colors">
          {event.title}
        </h3>

        {/* Short Description */}
        <p className="text-slate-600 text-sm line-clamp-2 mb-4 leading-relaxed flex-grow">
          {event.shortDescription}
        </p>

        {/* Location snippet */}
        <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-4 bg-slate-50 p-2 rounded-lg border border-slate-100">
          <svg className="w-4 h-4 text-slate-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          <span className="truncate">{event.location}</span>
        </div>

        {/* Footer info & Button */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between mt-auto">
          <div>
            <span className="block text-[11px] text-slate-400 uppercase font-medium">ค่าเข้างาน</span>
            <span className="text-sm font-bold text-slate-900">{event.price}</span>
          </div>
          <div className="text-right">
            <span className={`block text-[11px] font-medium ${isSeatsLow ? "text-amber-600 font-semibold" : "text-slate-500"}`}>
              {event.availableSeats > 0 ? `เหลือ ${event.availableSeats} ที่นั่ง` : "ที่นั่งเต็มแล้ว"}
            </span>
            <Link
              href={`/events/${event.id}`}
              className="inline-flex items-center justify-center text-xs font-semibold text-blue-600 hover:text-blue-700 hover:underline gap-1 mt-0.5"
            >
              ดูรายละเอียด
              <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
