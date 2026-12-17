import React, { useState } from 'react'
import { ArrowDown, Calculator, Database, Server } from 'lucide-react'
import ArchitectureDiagram from '../components/ArchitectureDiagram'
import { ARCHITECTURE_LAYERS } from '../data/presentationData'

export default function Slide04Architecture() {
  const [activeLayerId, setActiveLayerId] = useState('orchestration')

  const activeLayer =
    ARCHITECTURE_LAYERS.find((l) => l.id === activeLayerId) || ARCHITECTURE_LAYERS[0]

  return (
    <div className="flex min-h-full w-full flex-col justify-between gap-3.5 px-6 py-5 sm:px-10 sm:py-6">
      {/* Header */}
      <div className="flex flex-col gap-1.5">
        <span className="slide-pill w-fit">Slide 05 · System Architecture</span>
        <div className="flex flex-col justify-between gap-2 lg:flex-row lg:items-end">
          <h2 className="font-display text-3xl font-extrabold text-[#0F172A] lg:text-4xl">
            System Architecture –{' '}
            <span className="text-[#0E76D6]">MERN + Multi-Agent AI</span>
          </h2>
          <p className="max-w-xl text-sm text-slate-600">
            Five stacked layers connect the React UI to LangGraph.js orchestration, Google
            Gemini reasoning, deterministic JS statistical models, and MongoDB.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid flex-1 grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
        {/* Left: Interactive 5-Layer Stack */}
        <div className="flex flex-col justify-between gap-3 lg:col-span-6">
          <div className="flex flex-col gap-1.5">
            {ARCHITECTURE_LAYERS.map((layer, idx) => {
              const isActive = layer.id === activeLayerId
              return (
                <React.Fragment key={layer.id}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveLayerId(layer.id)}
                    onClick={() => setActiveLayerId(layer.id)}
                    className={`saas-card flex items-center justify-between gap-3 rounded-xl px-4 py-3 text-left transition-all ${
                      isActive
                        ? 'border-[#0E76D6] bg-[#EFF6FF] shadow-md'
                        : 'hover:border-slate-300'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2.5">
                        <span
                          className="h-3 w-3 shrink-0 rounded-full"
                          style={{ backgroundColor: layer.color }}
                        />
                        <span className="font-mono text-xs font-bold uppercase text-[#0E76D6]">
                          {layer.level}
                        </span>
                        <span className="font-display text-base font-bold text-[#0F172A]">
                          {layer.name}
                        </span>
                      </div>
                      <p className="mt-0.5 truncate text-xs font-medium text-slate-600">
                        {layer.tech}
                      </p>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-3 py-1 text-xs font-semibold ${
                        isActive
                          ? 'bg-[#0E76D6] text-white'
                          : 'border border-slate-200 bg-slate-50 text-slate-600'
                      }`}
                    >
                      Inspect
                    </span>
                  </button>
                  {idx < ARCHITECTURE_LAYERS.length - 1 && (
                    <div className="flex justify-center">
                      <ArrowDown className="h-3.5 w-3.5 text-[#0E76D6]/60" />
                    </div>
                  )}
                </React.Fragment>
              )
            })}
          </div>

          <div className="rounded-2xl border border-[#BFDBFE] bg-[#EFF6FF] p-3.5">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#0E76D6]">
              <Calculator className="h-4 w-4" />
              Supporting Engine: JavaScript Statistical Models
            </div>
            <p className="mt-1 text-sm leading-snug text-[#0F172A]">
              Performs deterministic forecasting, Z-Score anomaly detection, and Logistic
              Regression delay scoring—keeping numerical logic out of the LLM.
            </p>
          </div>
        </div>

        {/* Right: Dark Navy 3D Architecture + White Layer Inspector */}
        <div className="flex flex-col justify-between gap-3 lg:col-span-6">
          <div className="console-frame flex h-[280px] flex-1 flex-col justify-between overflow-hidden rounded-3xl p-4 text-white lg:h-auto">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#5CE1FF]">
                3D Layered Data Flow
              </span>
              <span className="text-xs text-slate-300">
                Hover 3D slabs or drag to inspect
              </span>
            </div>
            <div className="relative flex-1">
              <ArchitectureDiagram
                activeLayerId={activeLayerId}
                onHoverLayer={setActiveLayerId}
                onSelectLayer={setActiveLayerId}
              />
            </div>
          </div>

          <div className="saas-card rounded-2xl p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span
                  className="h-3 w-3 rounded-full"
                  style={{ backgroundColor: activeLayer.color }}
                />
                <h3 className="font-display text-lg font-bold text-[#0F172A]">
                  {activeLayer.name}
                </h3>
              </div>
              <span className="rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-3 py-0.5 text-xs font-semibold text-[#0E76D6]">
                {activeLayer.tech}
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {activeLayer.summary}
            </p>
            <ul className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-3">
              {activeLayer.details.map((d) => (
                <li
                  key={d}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-2.5 text-xs font-medium leading-snug text-slate-700"
                >
                  {d}
                </li>
              ))}
            </ul>
            <div className="mt-3 flex flex-wrap items-center gap-4 border-t border-slate-100 pt-2.5 text-xs font-semibold text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <Server className="h-3.5 w-3.5 text-[#0E76D6]" /> Docker • Vercel • Render
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Database className="h-3.5 w-3.5 text-[#0E76D6]" /> MongoDB Atlas
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
