import React from 'react'
import {
  Calculator,
  GitMerge,
  ShieldCheck,
  Activity,
  Check,
  X,
} from 'lucide-react'

const UVP_PILLARS = [
  {
    title: 'Code Does the Numbers. LLM Only Explains.',
    badge: 'Zero Math Hallucination',
    desc: 'Deterministic JavaScript models (Moving Average, Exponential Smoothing, MAPE, Z-Score, Logistic Regression) compute all forecasts and risk scores, while Google Gemini handles natural-language parsing and clear reasoning.',
    icon: Calculator,
    accent: '#0E76D6',
  },
  {
    title: 'Stateful Multi-Agent Orchestration',
    badge: 'LangGraph.js Workflow',
    desc: 'Instead of isolated chatbots, one central Orchestrator routes state across Inventory, Procurement, Transport, Finance, and Operations with full MongoDB execution audit trails.',
    icon: GitMerge,
    accent: '#16A34A',
  },
  {
    title: 'Human-Supervised Financial Governance',
    badge: 'Built-In Risk Guard',
    desc: 'Automatic threshold policies (< ₹20k auto, ₹20k–< ₹60k Manager, ≥ ₹60k Director) and Z-Score duplicate/split-PO anomaly holds keep authorised leaders in control.',
    icon: ShieldCheck,
    accent: '#7C3AED',
  },
  {
    title: 'Unified Real-Time Operational Visibility',
    badge: 'MERN + Socket.IO',
    desc: 'Every agent step, approval action, and KPI update streams live to enterprise dashboards with JWT role-based access and strict Zod payload validation.',
    icon: Activity,
    accent: '#0284C7',
  },
]

const COMPARISON_ROWS = [
  {
    aspect: 'Cross-Department Coordination',
    traditional: 'Manual emails & disconnected spreadsheets',
    agentops: 'Automated 6-agent LangGraph.js orchestration',
  },
  {
    aspect: 'Numerical & Risk Accuracy',
    traditional: 'Error-prone manual checks or LLM guesswork',
    agentops: 'Deterministic JS math + Gemini explanations',
  },
  {
    aspect: 'Financial Anomaly & Approval',
    traditional: 'Post-audit discovery of split/duplicate POs',
    agentops: 'Pre-execution Z-Score flags & tiered HITL gate',
  },
  {
    aspect: 'Operational Visibility',
    traditional: 'Delayed weekly status reports across silos',
    agentops: 'Live Socket.IO telemetry & full MongoDB audit logs',
  },
]

export default function Slide04UVP() {
  return (
    <div className="flex min-h-full w-full flex-col justify-between gap-4 px-6 py-5 sm:px-10 sm:py-6">
      {/* Header */}
      <div className="flex flex-col gap-1.5">
        <span className="slide-pill w-fit">Slide 04 · Unique Value Proposition</span>
        <div className="flex flex-col justify-between gap-2 lg:flex-row lg:items-end">
          <h2 className="font-display text-3xl font-extrabold text-[#0F172A] lg:text-4xl">
            Why <span className="text-[#0E76D6]">AgentOps</span> Stands Apart
          </h2>
          <p className="max-w-xl text-sm text-slate-600">
            Combining deterministic mathematical rigour, stateful multi-agent orchestration,
            and human-supervised governance in one unified platform.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid flex-1 grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
        {/* Left: 4 UVP Pillar Cards */}
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:col-span-7">
          {UVP_PILLARS.map((pillar) => {
            const Icon = pillar.icon
            return (
              <div
                key={pillar.title}
                className="saas-card-hover flex flex-col justify-between rounded-2xl p-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50"
                      style={{ color: pillar.accent }}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span
                      className="rounded-full px-2.5 py-0.5 text-[11px] font-bold"
                      style={{
                        backgroundColor: `${pillar.accent}14`,
                        color: pillar.accent,
                      }}
                    >
                      {pillar.badge}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-base font-bold text-[#0F172A]">
                    {pillar.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {pillar.desc}
                  </p>
                </div>
              </div>
            )
          })}
        </div>

        {/* Right: Dark Navy Value Matrix / Traditional vs AgentOps */}
        <div className="flex flex-col justify-between gap-3.5 lg:col-span-5">
          <div className="console-frame flex flex-1 flex-col justify-between rounded-3xl p-5 text-white">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold uppercase tracking-wider text-[#5CE1FF]">
                  Enterprise Advantage Matrix
                </span>
                <span className="rounded-full border border-emerald-400/40 bg-emerald-500/15 px-3 py-0.5 text-[11px] font-bold text-emerald-300">
                  Deterministic + AI
                </span>
              </div>
              <h3 className="mt-2 font-display text-xl font-bold text-white">
                Traditional Silos vs. AgentOps AI
              </h3>
            </div>

            <div className="mt-4 space-y-2.5">
              {COMPARISON_ROWS.map((row) => (
                <div
                  key={row.aspect}
                  className="rounded-2xl border border-white/10 bg-white/5 p-3"
                >
                  <p className="text-xs font-bold uppercase tracking-wider text-[#5CE1FF]">
                    {row.aspect}
                  </p>
                  <div className="mt-1.5 grid grid-cols-1 gap-1.5 text-xs">
                    <div className="flex items-start gap-2 text-slate-300">
                      <X className="mt-0.5 h-3.5 w-3.5 shrink-0 text-red-400" />
                      <span>{row.traditional}</span>
                    </div>
                    <div className="flex items-start gap-2 font-semibold text-white">
                      <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-400" />
                      <span>{row.agentops}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="saas-card rounded-2xl border-[#BFDBFE] bg-[#EFF6FF] p-4">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#0E76D6]">
              Core Differentiation
            </p>
            <p className="mt-1 text-sm font-semibold text-[#0F172A]">
              Auditable business math + explainable Gemini reasoning + human financial
              authority in one connected workflow.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
