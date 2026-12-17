import React from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

export default function SlideNavigation({
  currentSlide,
  totalSlides,
  slideTitle,
  onPrev,
  onNext,
}) {
  const isFirst = currentSlide === 0
  const isLast = currentSlide === totalSlides - 1

  return (
    <footer className="relative z-40 flex h-12 shrink-0 items-center justify-between border-t border-slate-200 bg-white/95 px-5 backdrop-blur-md sm:px-8">
      {/* Left: Slide Counter & Title */}
      <div className="flex min-w-0 items-center gap-2.5">
        <span className="rounded-full bg-[#EFF6FF] px-2.5 py-0.5 font-mono text-xs font-bold text-[#0E76D6]">
          {String(currentSlide + 1).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
        </span>
        <span className="truncate text-xs font-semibold text-slate-600 sm:text-sm">
          {slideTitle}
        </span>
      </div>

      {/* Center: Keyboard Shortcut Hint */}
      <div className="hidden items-center gap-2 text-[11px] font-medium text-slate-500 lg:flex">
        <kbd className="rounded border border-slate-200 bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] text-slate-700">
          ←
        </kbd>
        <kbd className="rounded border border-slate-200 bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] text-slate-700">
          →
        </kbd>
        <span>or</span>
        <kbd className="rounded border border-slate-200 bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] text-slate-700">
          Space
        </kbd>
        <span>to navigate</span>
        <span className="mx-1 text-slate-300">•</span>
        <kbd className="rounded border border-slate-200 bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] text-slate-700">
          Home
        </kbd>
        <span>/</span>
        <kbd className="rounded border border-slate-200 bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] text-slate-700">
          End
        </kbd>
      </div>

      {/* Right: Pill Prev / Next Controls */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onPrev}
          disabled={isFirst}
          className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Previous</span>
        </button>

        <button
          type="button"
          onClick={onNext}
          disabled={isLast}
          className="inline-flex items-center gap-1 rounded-full bg-[#0E76D6] px-4 py-1.5 text-xs font-semibold text-white shadow-sm transition-all hover:bg-[#0B5FB0] disabled:cursor-not-allowed disabled:opacity-40"
        >
          <span className="hidden sm:inline">Next</span>
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
      </div>
    </footer>
  )
}
