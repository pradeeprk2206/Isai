import React from 'react'
import { QRCodeSVG } from 'qrcode.react'
import { ExternalLink, RotateCcw } from 'lucide-react'

const LIVE_DEMO_URL = 'https://enterprise-operational-system.vercel.app'

export default function Slide10Conclusion({ onRestart }) {
  return (
    <div className="relative flex min-h-full w-full flex-col items-center justify-center gap-7 px-6 py-8 text-center sm:px-12">
      <div className="flex flex-col items-center gap-3">
        <span className="slide-pill">Slide 09 · Live Demo</span>
        <h1 className="font-display text-5xl font-extrabold tracking-tight text-[#0F172A] sm:text-7xl">
          Thank <span className="text-[#0E76D6]">You</span>
        </h1>
      </div>

      {/* Scannable Live Demo QR Code Card */}
      <div className="saas-card flex flex-col items-center gap-4 rounded-3xl border border-slate-200 bg-white p-7 shadow-[0_24px_60px_-18px_rgba(14,118,214,0.18)] sm:p-8">
        <span className="rounded-full bg-[#EFF6FF] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0E76D6]">
          Scan for Live Demo
        </span>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <QRCodeSVG
            value={LIVE_DEMO_URL}
            size={210}
            level="M"
            bgColor="#FFFFFF"
            fgColor="#0F172A"
            includeMargin={false}
          />
        </div>

        <a
          href={LIVE_DEMO_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-[#0E76D6] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#0B5FB0]"
        >
          <span>{LIVE_DEMO_URL}</span>
          <ExternalLink className="h-4 w-4" />
        </a>
      </div>

      <button
        type="button"
        onClick={onRestart}
        className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-2 text-xs font-bold text-slate-700 shadow-sm transition-colors hover:border-[#0E76D6] hover:bg-[#EFF6FF] hover:text-[#0E76D6]"
      >
        <RotateCcw className="h-3.5 w-3.5" />
        Restart Presentation
      </button>
    </div>
  )
}
