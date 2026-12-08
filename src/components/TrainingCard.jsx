import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, Award } from 'lucide-react';

export default function TrainingCard({ training }) {
  return (
    <Link
      to={`/pelatihan/${training.slug}`}
      className="group flex flex-row overflow-hidden rounded-xl border border-[#E2E8F0] bg-white shadow-card transition-all duration-200 ease-out hover:border-[#1D63B8]/60 hover:shadow-card-hover"
    >
      {/* Thumbnail Sisi Kiri + Badge Pil Biru */}
      <div className="relative w-32 shrink-0 overflow-hidden bg-[#F4F7FB] sm:w-36">
        <img
          src={training.image}
          alt={training.shortTitle}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-200 ease-out group-hover:scale-[1.02]"
        />
        <span className="absolute left-2.5 top-2.5 inline-flex items-center rounded-full bg-[#15549A] px-2.5 py-0.5 text-[11px] font-semibold text-white shadow-sm">
          {training.method}
        </span>
      </div>

      {/* Konten Sisi Kanan */}
      <div className="flex min-w-0 flex-1 flex-col justify-between p-4">
        <div>
          <span className="inline-block text-[11px] font-semibold uppercase tracking-wider text-[#15549A]">
            {training.certification}
          </span>
          <h3 className="mt-1 line-clamp-2 text-sm font-bold leading-snug text-[#1E293B] transition-colors duration-200 group-hover:text-[#15549A] sm:text-[15px]">
            {training.shortTitle}
          </h3>
        </div>

        <div className="mt-3 space-y-1.5 border-t border-[#E2E8F0] pt-2.5 text-xs text-[#64748B]">
          <div className="flex items-center gap-1.5">
            <Award className="h-3.5 w-3.5 shrink-0 text-[#64748B]" strokeWidth={1.75} />
            <span className="truncate">
              {training.typeLabel} &bull; {training.category}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#64748B]" strokeWidth={1.75} />
            <span className="truncate">{training.location}</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 shrink-0 text-[#64748B]" strokeWidth={1.75} />
            <span className="truncate font-medium text-[#1E293B]">{training.dateRange}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
