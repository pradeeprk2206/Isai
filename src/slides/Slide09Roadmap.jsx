import React from 'react'
import { CheckCircle2, AlertTriangle, Rocket } from 'lucide-react'
import CloudNetwork3DScene from '../components/scenes/CloudNetwork3DScene'

const CURRENT_IMPLEMENTATION = [
  'MERN application architecture (MongoDB, Express, React, Node.js)',
  'Six coordinated AI agents via LangGraph.js & LangChain.js',
  'Synthetic enterprise datasets for inventory, suppliers & orders',
  'Human Approval Centre with Approve / Reject / Modify actions',
  'Agent execution logs & real-time Socket.IO dashboards',
  'Demand forecasting & Z-Score / Logistic Regression anomaly checks',
  'JWT & bcryptjs role-based access and authentication',
]

const CURRENT_LIMITATIONS = [
  'Uses synthetic datasets rather than live enterprise ERP transactions',
  'Direct SAP / ERP integration is not yet implemented',
  'Live external supplier quotation APIs are not yet connected',
]

const FUTURE_ROADMAP = [
  'SAP and enterprise ERP integrations',
  'Live supplier & logistics carrier APIs',
  'Multi-warehouse inventory management',
  'Predictive analytics on larger historical datasets',
  'Cloud scaling & multi-tenant architecture',
  'Email and messaging-based approval notifications',
]

export default function Slide09Roadmap() {
  return (
    <div className="flex min-h-full w-full flex-col justify-between gap-3.5 px-6 py-5 sm:px-10 sm:py-6">
      {/* Header */}
      <div className="flex flex-col gap-1.5">
        <span className="slide-pill w-fit">Slide 08 · Implementation &amp; Future Scope</span>
        <div className="flex flex-col justify-between gap-2 lg:flex-row lg:items-end">
          <h2 className="font-display text-3xl font-extrabold text-[#0F172A] lg:text-4xl">
            From Hackathon Prototype to{' '}
            <span className="text-[#0E76D6]">Enterprise Deployment</span>
          </h2>
          <p className="max-w-xl text-sm text-slate-600">
            Transparent engineering scope: what runs today in the prototype, current
            boundaries, and the path to production scale.
          </p>
        </div>
      </div>

      {/* Main Layout */}
      <div className="grid flex-1 grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
        {/* Column 1: Current Implementation & Limitations */}
        <div className="saas-card flex flex-col justify-between rounded-2xl p-5 lg:col-span-4">
          <div>
            <div className="flex items-center gap-2.5 text-emerald-600">
              <CheckCircle2 className="h-5 w-5" />
              <h3 className="font-display text-lg font-bold text-[#0F172A]">
                Current Implementation
              </h3>
            </div>
            <ul className="mt-3.5 space-y-2">
              {CURRENT_IMPLEMENTATION.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-xs text-slate-700 sm:text-sm">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-3.5">
            <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-800">
              <AlertTriangle className="h-4 w-4 text-amber-600" />
              Current Prototype Limitations
            </div>
            <ul className="mt-2 space-y-1">
              {CURRENT_LIMITATIONS.map((lim) => (
                <li key={lim} className="text-xs leading-snug text-amber-950">
                  • {lim}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Column 2: Future Enterprise Roadmap */}
        <div className="saas-card flex flex-col justify-between rounded-2xl p-5 lg:col-span-4">
          <div>
            <div className="flex items-center gap-2.5 text-[#0E76D6]">
              <Rocket className="h-5 w-5" />
              <h3 className="font-display text-lg font-bold text-[#0F172A]">
                Future Development Roadmap
              </h3>
            </div>
            <p className="mt-1.5 text-xs text-slate-500">
              Planned extensions from hackathon prototype to multi-tenant enterprise scale:
            </p>
            <div className="mt-3.5 space-y-2.5">
              {FUTURE_ROADMAP.map((step, i) => (
                <div
                  key={step}
                  className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50/80 p-3"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#EFF6FF] font-mono text-xs font-extrabold text-[#0E76D6]">
                    0{i + 1}
                  </span>
                  <span className="text-sm font-semibold text-[#0F172A]">{step}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Column 3: Dark Navy 3D Enterprise Cloud Expansion */}
        <div className="console-frame flex h-[340px] flex-col justify-between overflow-hidden rounded-3xl p-4 text-white lg:col-span-4 lg:h-auto">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#5CE1FF]">
              3D Connected Enterprise Cloud
            </span>
            <p className="text-xs text-slate-300">
              Expanding outward to ERPs, warehouses, suppliers &amp; logistics
            </p>
          </div>
          <div className="relative flex-1">
            <CloudNetwork3DScene />
          </div>
          <div className="rounded-xl border border-white/15 bg-[#061328]/90 p-3.5 text-xs leading-relaxed text-slate-200">
            Containerised with <span className="font-bold text-[#35D5FF]">Docker</span>{' '}
            and deployable across <span className="font-bold text-[#35D5FF]">Vercel</span>,{' '}
            <span className="font-bold text-[#35D5FF]">Render</span>, and{' '}
            <span className="font-bold text-[#35D5FF]">MongoDB Atlas</span>.
          </div>
        </div>
      </div>
    </div>
  )
}
