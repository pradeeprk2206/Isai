import React from 'react'
import { BrainCircuit, Sigma, Sparkles, Check } from 'lucide-react'
import Intelligence3DScene from '../components/scenes/Intelligence3DScene'
import { STATISTICAL_METHODS } from '../data/presentationData'

const GEMINI_CAPABILITIES = [
  'Natural-language order parsing into structured tasks',
  'Understanding complex business requirements & SLAs',
  'Supplier recommendation narratives & trade-offs',
  'Executive summaries for Manager & Director approval',
  'Plain-language explanations of statistical alerts',
]

export default function Slide07Intelligence() {
  return (
    <div className="flex min-h-full w-full flex-col justify-between gap-3.5 px-6 py-5 sm:px-10 sm:py-6">
      {/* Header */}
      <div className="flex flex-col gap-1.5">
        <span className="slide-pill w-fit">Slide 07 · AI &amp; Decision Intelligence</span>
        <div className="flex flex-col justify-between gap-2 lg:flex-row lg:items-end">
          <h2 className="font-display text-3xl font-extrabold text-[#0F172A] lg:text-4xl">
            Combining AI Reasoning with{' '}
            <span className="text-[#0E76D6]">Mathematical Accuracy</span>
          </h2>
          <div className="inline-flex items-center gap-2 rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-4 py-2 text-xs font-extrabold text-[#0E76D6] sm:text-sm">
            <Sparkles className="h-4 w-4" />
            Core Principle: Code does the numbers. LLM only explains.
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid flex-1 grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
        {/* Section A: LLM Intelligence (Google Gemini) */}
        <div className="saas-card flex flex-col justify-between rounded-2xl p-5 lg:col-span-4">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-purple-200 bg-purple-50 text-purple-600">
                <BrainCircuit className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-purple-600">
                  Section A · Semantic Layer
                </p>
                <h3 className="font-display text-lg font-bold text-[#0F172A]">
                  LLM Intelligence – Google Gemini
                </h3>
              </div>
            </div>

            <ul className="mt-4 space-y-3">
              {GEMINI_CAPABILITIES.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-purple-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-4 rounded-xl border border-purple-200 bg-purple-50 p-3.5 text-xs leading-relaxed text-purple-950 sm:text-sm">
            <span className="font-bold text-purple-700">Role via LangChain.js:</span>{' '}
            Handles unstructured intent extraction and human-readable explanations—never
            approximating financial or statistical arithmetic.
          </div>
        </div>

        {/* Center: Dark Navy 3D Dual Intelligence Core */}
        <div className="flex flex-col justify-between gap-3.5 lg:col-span-4">
          <div className="console-frame flex h-[280px] flex-1 flex-col justify-between overflow-hidden rounded-3xl p-4 text-white lg:h-auto">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#5CE1FF]">
                3D Hybrid Intelligence Core
              </span>
              <span className="text-xs text-slate-300">Drag to orbit</span>
            </div>
            <div className="relative flex-1">
              <Intelligence3DScene />
            </div>
          </div>

          <div className="saas-card rounded-2xl p-4">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#0E76D6]">
              Why Combine Both Engines?
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              Deterministic JavaScript algorithms guarantee repeatable, auditable numbers
              for demand forecasts, budgets, and risk scores. Gemini translates them into
              clear executive decisions.
            </p>
          </div>
        </div>

        {/* Section B: Statistical Intelligence (JavaScript) */}
        <div className="saas-card flex flex-col justify-between rounded-2xl p-5 lg:col-span-4">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#BFDBFE] bg-[#EFF6FF] text-[#0E76D6]">
                <Sigma className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-[#0E76D6]">
                  Section B · Deterministic Layer
                </p>
                <h3 className="font-display text-lg font-bold text-[#0F172A]">
                  Statistical Intelligence – JavaScript
                </h3>
              </div>
            </div>

            <div className="mt-3.5 space-y-2.5">
              {STATISTICAL_METHODS.map((m) => (
                <div
                  key={m.name}
                  className="rounded-xl border border-slate-200 bg-slate-50/80 p-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-[#0F172A]">{m.name}</span>
                    <span className="rounded-full bg-[#EFF6FF] px-2.5 py-0.5 text-[11px] font-bold text-[#0E76D6]">
                      {m.purpose}
                    </span>
                  </div>
                  <p className="mt-1 text-xs leading-snug text-slate-600">{m.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
