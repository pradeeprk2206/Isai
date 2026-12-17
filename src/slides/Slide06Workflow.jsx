import React, { useEffect, useState } from 'react'
import { Play, Pause, RotateCcw, PackageCheck } from 'lucide-react'
import WorkflowTimeline from '../components/WorkflowTimeline'
import { WORKFLOW_STEPS } from '../data/presentationData'

export default function Slide06Workflow() {
  const [activeStep, setActiveStep] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)

  useEffect(() => {
    if (!isPlaying) return
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % WORKFLOW_STEPS.length)
    }, 2400)
    return () => clearInterval(timer)
  }, [isPlaying])

  const current = WORKFLOW_STEPS[activeStep]

  return (
    <div className="flex min-h-full w-full flex-col justify-between gap-3.5 px-6 py-5 sm:px-10 sm:py-6">
      {/* Header */}
      <div className="flex flex-col gap-1.5">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="slide-pill">Slide 07 · End-to-End Workflow</span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3.5 py-1 text-xs font-bold text-amber-800">
            <PackageCheck className="h-3.5 w-3.5 text-amber-600" />
            Illustrative Scenario: Fulfil 500 Laptops within 12 Days
          </span>
        </div>
        <div className="flex flex-col justify-between gap-2 lg:flex-row lg:items-end">
          <h2 className="font-display text-3xl font-extrabold text-[#0F172A] lg:text-4xl">
            From Business Request to{' '}
            <span className="text-[#0E76D6]">Intelligent Execution</span>
          </h2>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#0E76D6] px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-[#0B5FB0]"
            >
              {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {isPlaying ? 'Pause Flow' : 'Play Flow'}
            </button>
            <button
              type="button"
              onClick={() => {
                setIsPlaying(false)
                setActiveStep(0)
              }}
              className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
              title="Reset to Step 01"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Embedded Dark Navy 3D Supply Chain Flow */}
      <div className="console-frame relative h-[230px] overflow-hidden rounded-3xl p-3 text-white sm:h-[245px]">
        <div className="pointer-events-none absolute left-5 top-3.5 z-10 text-xs font-extrabold uppercase tracking-wider text-[#5CE1FF]">
          3D Supply Chain Stage Progression
        </div>
        <WorkflowTimeline activeStepIndex={activeStep} />
      </div>

      {/* 9-Step Horizontal Interactive Timeline */}
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-5 lg:grid-cols-9">
        {WORKFLOW_STEPS.map((item, idx) => {
          const isCurrent = idx === activeStep
          const isCompleted = idx < activeStep
          return (
            <button
              key={item.step}
              type="button"
              onClick={() => {
                setIsPlaying(false)
                setActiveStep(idx)
              }}
              className={`flex flex-col justify-between rounded-xl border p-3 text-left transition-all ${
                isCurrent
                  ? 'border-[#0E76D6] bg-[#EFF6FF] shadow-md ring-1 ring-[#0E76D6]/25'
                  : isCompleted
                  ? 'border-blue-200 bg-white'
                  : 'border-slate-200 bg-white/80 hover:border-slate-300'
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`font-mono text-xs font-extrabold ${
                    isCurrent ? 'text-[#0E76D6]' : 'text-slate-500'
                  }`}
                >
                  {item.step}
                </span>
                <span
                  className={`h-2 w-2 rounded-full ${
                    isCurrent
                      ? 'animate-pulse bg-[#0E76D6]'
                      : isCompleted
                      ? 'bg-[#60A5FA]'
                      : 'bg-slate-200'
                  }`}
                />
              </div>
              <p className="mt-1.5 text-xs font-bold leading-snug text-[#0F172A]">
                {item.title}
              </p>
              <p className="mt-0.5 truncate text-[11px] font-medium text-slate-500">
                {item.actor}
              </p>
            </button>
          )
        })}
      </div>

      {/* Active Step Explanation Banner */}
      <div className="saas-card flex flex-col justify-between gap-3 rounded-2xl p-4 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0E76D6] font-mono text-sm font-extrabold text-white">
            {current.step}
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-display text-lg font-bold text-[#0F172A]">
                Step {current.step} — {current.title}
              </h3>
              <span className="rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-3 py-0.5 text-xs font-bold text-[#0E76D6]">
                {current.actor}
              </span>
            </div>
            <p className="mt-1 text-sm text-slate-600">{current.desc}</p>
          </div>
        </div>
        <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-medium text-slate-700 sm:max-w-sm">
          {current.detail}
        </div>
      </div>
    </div>
  )
}
