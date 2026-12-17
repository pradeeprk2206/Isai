import React, { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Users,
  PackageX,
  FileSearch,
  Truck,
  AlertTriangle,
  Network,
} from 'lucide-react'
import Problem3DScene from '../components/scenes/Problem3DScene'
import { BUSINESS_PROBLEMS } from '../data/presentationData'

const ICONS = {
  manual: Users,
  inventory: PackageX,
  procurement: FileSearch,
  logistics: Truck,
  finance: AlertTriangle,
  disconnected: Network,
}

export default function Slide02Problem() {
  const [unifiedPreview, setUnifiedPreview] = useState(false)

  return (
    <div className="flex min-h-full w-full flex-col justify-between gap-4 px-6 py-5 sm:px-10 sm:py-6">
      {/* Header */}
      <div className="flex flex-col gap-1.5">
        <span className="slide-pill w-fit">Slide 02 · Business Problem</span>
        <div className="flex flex-col justify-between gap-2 lg:flex-row lg:items-end">
          <h2 className="font-display text-3xl font-extrabold text-[#0F172A] lg:text-4xl">
            The Challenges in{' '}
            <span className="text-[#0E76D6]">Traditional Enterprise</span> Operations
          </h2>
          <p className="max-w-xl text-sm text-slate-600">
            Departments operate with isolated data and manual handoffs, driving delays,
            excess costs, and financial exposure.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid flex-1 grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
        {/* Six Problem Cards */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
          {BUSINESS_PROBLEMS.map((problem, idx) => {
            const Icon = ICONS[problem.id]
            return (
              <motion.div
                key={problem.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.04 }}
                className="saas-card-hover flex flex-col justify-between rounded-2xl p-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-red-200 bg-red-50 text-red-600">
                        <Icon className="h-4 w-4" />
                      </div>
                      <h3 className="font-display text-base font-bold text-[#0F172A]">
                        {problem.title}
                      </h3>
                    </div>
                    <span className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-[11px] font-semibold text-slate-600">
                      {problem.tag}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {problem.desc}
                  </p>
                </div>
                <p className="mt-3 border-t border-slate-100 pt-2 text-xs font-bold text-amber-700">
                  Impact: {problem.impact}
                </p>
              </motion.div>
            )
          })}
        </div>

        {/* Right: Dark Navy 3D Silos vs Unified Showcase */}
        <div className="flex flex-col justify-between gap-3.5 lg:col-span-5">
          <div className="console-frame flex h-[340px] flex-1 flex-col justify-between overflow-hidden rounded-3xl p-4 text-white lg:h-auto">
            <div className="z-10 flex items-center justify-between gap-2">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#5CE1FF]">
                  3D Enterprise Topology
                </p>
                <p className="text-xs text-slate-300">
                  {unifiedPreview
                    ? 'Connected AgentOps coordination'
                    : 'Disconnected department silos'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setUnifiedPreview((v) => !v)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors ${
                  unifiedPreview
                    ? 'border-[#35D5FF] bg-[#0E76D6] text-white'
                    : 'border-red-400/50 bg-red-500/20 text-red-200 hover:bg-red-500/30'
                }`}
              >
                {unifiedPreview ? 'Show Silos' : 'Preview Connected'}
              </button>
            </div>

            <div className="relative flex-1">
              <Problem3DScene unified={unifiedPreview} />
            </div>
          </div>

          <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
            <p className="text-xs font-extrabold uppercase tracking-wider text-amber-800">
              Enterprise Consequence
            </p>
            <p className="mt-1 text-sm font-medium leading-relaxed text-amber-950">
              Delayed order execution, higher operational expenses, undetected duplicate or
              split purchase orders, and poor decision visibility.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
