import React from 'react'

export default function ProgressIndicator({
  currentSlide,
  totalSlides,
  onSelectSlide,
  slidesMeta,
}) {
  return (
    <div className="flex w-full items-center gap-1.5">
      {slidesMeta.map((slide, idx) => {
        const isActive = idx === currentSlide
        const isPast = idx < currentSlide
        return (
          <button
            key={slide.id}
            type="button"
            onClick={() => onSelectSlide(idx)}
            title={`${slide.num} — ${slide.label}`}
            className="group relative flex h-5 flex-1 items-center justify-center rounded transition-all focus:outline-none"
          >
            <span
              className={`h-1.5 w-full rounded-full transition-all duration-300 ${
                isActive
                  ? 'bg-[#0E76D6] shadow-[0_0_8px_rgba(14,118,214,0.45)]'
                  : isPast
                  ? 'bg-[#60A5FA]'
                  : 'bg-slate-200 group-hover:bg-slate-300'
              }`}
            />
            <span className="pointer-events-none absolute -bottom-7 left-1/2 z-50 hidden -translate-x-1/2 whitespace-nowrap rounded-md border border-slate-200 bg-[#0F172A] px-2 py-0.5 text-[10px] font-medium text-white shadow-lg group-hover:block">
              {slide.num} · {slide.short}
            </span>
          </button>
        )
      })}
    </div>
  )
}
