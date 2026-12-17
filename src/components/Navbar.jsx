import React from 'react'
import { ArrowUpRight, Minimize2 } from 'lucide-react'
import ProgressIndicator from './ProgressIndicator'

export default function Navbar({
  currentSlide,
  totalSlides,
  onSelectSlide,
  isFullscreen,
  onToggleFullscreen,
  slidesMeta,
}) {
  return (
    <header className="relative z-40 flex h-14 shrink-0 items-center justify-between border-b border-slate-200 bg-white/95 px-5 backdrop-blur-md sm:px-8">
      {/* Left: Brand Wordmark matching reference */}
      <button
        type="button"
        onClick={() => onSelectSlide(0)}
        className="flex items-baseline gap-1 text-left focus:outline-none"
        title="Return to Slide 01"
      >
        <span className="font-display text-lg font-extrabold tracking-tight text-[#0F172A]">
          Agent<span className="text-[#0E76D6]">Ops</span>
        </span>
        <sup className="text-[10px] font-bold uppercase tracking-wider text-[#0E76D6]">
          AI
        </sup>
      </button>

      {/* Center: Slide Progress + Quick Section Links */}
      <div className="mx-4 flex flex-1 items-center justify-center gap-5 max-w-2xl">
        <div className="hidden items-center gap-4 text-xs font-semibold text-slate-500 md:flex">
          <button
            type="button"
            onClick={() => onSelectSlide(0)}
            className={`border-b-2 pb-0.5 transition-colors ${
              currentSlide === 0
                ? 'border-[#0E76D6] text-[#0E76D6]'
                : 'border-transparent hover:text-slate-900'
            }`}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => onSelectSlide(3)}
            className={`border-b-2 pb-0.5 transition-colors ${
              currentSlide === 3
                ? 'border-[#0E76D6] text-[#0E76D6]'
                : 'border-transparent hover:text-slate-900'
            }`}
          >
            Value Prop
          </button>
          <button
            type="button"
            onClick={() => onSelectSlide(4)}
            className={`border-b-2 pb-0.5 transition-colors ${
              currentSlide === 4
                ? 'border-[#0E76D6] text-[#0E76D6]'
                : 'border-transparent hover:text-slate-900'
            }`}
          >
            Architecture
          </button>
          <button
            type="button"
            onClick={() => onSelectSlide(8)}
            className={`border-b-2 pb-0.5 transition-colors ${
              currentSlide === 8
                ? 'border-[#0E76D6] text-[#0E76D6]'
                : 'border-transparent hover:text-slate-900'
            }`}
          >
            Live Demo
          </button>
        </div>

        <div className="flex-1 max-w-md">
          <ProgressIndicator
            currentSlide={currentSlide}
            totalSlides={totalSlides}
            onSelectSlide={onSelectSlide}
            slidesMeta={slidesMeta}
          />
        </div>
      </div>

      {/* Right: Slide Counter + Pill Fullscreen CTA */}
      <div className="flex items-center gap-3">
        <div className="hidden items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-semibold text-slate-600 sm:flex">
          <span className="font-mono font-bold text-[#0E76D6]">
            {String(currentSlide + 1).padStart(2, '0')}
          </span>
          <span className="text-slate-400">/</span>
          <span className="font-mono text-slate-500">
            {String(totalSlides).padStart(2, '0')}
          </span>
        </div>

        <button
          type="button"
          onClick={onToggleFullscreen}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#0E76D6] px-4 py-1.5 text-xs font-semibold text-white shadow-sm transition-all hover:bg-[#0B5FB0] focus:outline-none focus:ring-2 focus:ring-[#0E76D6]/40"
          title={isFullscreen ? 'Exit Fullscreen (F)' : 'Present Fullscreen (F)'}
        >
          <span>{isFullscreen ? 'Exit' : 'Present'}</span>
          {isFullscreen ? (
            <Minimize2 className="h-3.5 w-3.5" />
          ) : (
            <ArrowUpRight className="h-3.5 w-3.5" />
          )}
        </button>
      </div>
    </header>
  )
}
