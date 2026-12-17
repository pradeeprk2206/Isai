import React from 'react'
import {
  Bot,
  GitBranch,
  Zap,
  ShieldCheck,
  Rocket,
  Crown,
  Users,
  Target,
  Factory,
  Lightbulb,
  BarChart3,
  Layers,
  Database,
  ClipboardList,
  ShoppingCart,
  Truck,
  Coins,
  Settings,
  Home,
} from 'lucide-react'

const CAPABILITIES = [
  { label: '6 Specialised Agents', icon: Bot },
  { label: 'AI Orchestrator\n(LangGraph.js)', icon: GitBranch },
  { label: 'Real-Time\nDecision Support', icon: Zap },
  { label: 'Human-in-the-Loop\nApprovals', icon: ShieldCheck },
]

const TEAM_MEMBERS = [
  { name: 'Nitesh S', role: 'Team Leader', isLeader: true },
  { name: 'Pradeep R K', role: 'Team Member', isLeader: false },
  { name: 'Naveen Prasath', role: 'Team Member', isLeader: false },
]

const GLANCE_ITEMS = [
  { label: 'Domain', value: 'Enterprise Operations', icon: Factory },
  { label: 'Core Idea', value: 'Multi-Agent\nAI Orchestration', icon: Lightbulb },
  { label: 'Outcome', value: 'Automated, Transparent\n& Efficient Operations', icon: BarChart3 },
]

export default function Slide01Intro({ onNext }) {
  return (
    <div
      className="relative flex min-h-full w-full flex-col justify-between gap-4 overflow-hidden px-6 py-4 sm:px-9 sm:py-5"
      style={{
        background:
          'radial-gradient(ellipse 70% 60% at 75% 45%, rgba(147, 197, 253, 0.42), transparent 70%), radial-gradient(ellipse 55% 55% at 15% 20%, rgba(219, 234, 254, 0.85), transparent 70%), linear-gradient(145deg, #F0F6FF 0%, #E3EEFF 52%, #EDF4FF 100%)',
      }}
    >
      {/* Subtle decorative orbital wave at bottom */}
      <div className="pointer-events-none absolute -bottom-24 left-0 right-0 h-48 bg-gradient-to-t from-[#BFDBFE]/45 via-transparent to-transparent" />

      {/* Top Slide Header Strip */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-[#BFDBFE]/70 pb-2.5">
        <div className="flex items-center gap-3">
          <div className="flex items-baseline gap-0.5">
            <span className="font-display text-lg font-extrabold tracking-tight text-[#0F172A]">
              AgentOps
            </span>
            <sup className="text-[10px] font-extrabold text-[#1677FF]">AI</sup>
          </div>
          <span className="h-4 w-px bg-slate-300" />
          <span className="text-xs font-semibold text-slate-600 sm:text-sm">
            Enterprise Operational System
          </span>
        </div>

        <div className="hidden items-center gap-3 rounded-full bg-gradient-to-r from-[#1E3A6D] to-[#0F254C] px-4 py-1.5 text-[11px] font-semibold text-white shadow-sm md:flex">
          <span className="inline-flex items-center gap-1.5">
            <Layers className="h-3.5 w-3.5 text-[#5CE1FF]" /> Multi-Agent
          </span>
          <span className="text-white/40">•</span>
          <span className="inline-flex items-center gap-1.5">
            <GitBranch className="h-3.5 w-3.5 text-[#5CE1FF]" /> LLM
          </span>
          <span className="text-white/40">•</span>
          <span className="inline-flex items-center gap-1.5">
            <Zap className="h-3.5 w-3.5 text-[#5CE1FF]" /> Real-Time
          </span>
          <span className="text-white/40">•</span>
          <span className="inline-flex items-center gap-1.5">
            <Database className="h-3.5 w-3.5 text-[#5CE1FF]" /> Enterprise AI
          </span>
        </div>
      </div>

      {/* Main Hero Row */}
      <div className="relative z-10 grid flex-1 grid-cols-1 items-center gap-6 lg:grid-cols-12">
        {/* Left Hero Column */}
        <div className="flex flex-col gap-3.5 lg:col-span-6">
          <span className="w-fit rounded-full bg-[#D3E3FD] px-3.5 py-1 text-[11px] font-extrabold uppercase tracking-[0.14em] text-[#174EA6]">
            PROJECT INTRODUCTION
          </span>

          <div>
            <div className="relative inline-flex items-baseline gap-2.5">
              <h1 className="font-display text-5xl font-extrabold tracking-tight text-[#0A1120] sm:text-6xl">
                AgentOps
              </h1>
              <span className="relative font-display text-5xl font-extrabold tracking-tight text-[#1677FF] sm:text-6xl">
                AI
                {/* Decorative blue orbital arc + star */}
                <svg
                  viewBox="0 0 110 40"
                  className="pointer-events-none absolute -right-5 -top-4 h-10 w-24 text-[#1677FF]"
                  fill="none"
                >
                  <path
                    d="M8 28 C 28 -4, 86 -2, 102 22 C 106 28, 92 36, 74 34"
                    stroke="currentColor"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                  <path
                    d="M66 3 L68 9 L74 11 L68 13 L66 19 L64 13 L58 11 L64 9 Z"
                    fill="#35D5FF"
                  />
                </svg>
              </span>
            </div>

            <h2 className="mt-1.5 font-display text-xl font-bold text-[#0F172A] sm:text-2xl">
              An Agentic{' '}
              <span className="text-[#1665D8]">Enterprise Operational System</span>
            </h2>

            <p className="mt-2.5 max-w-xl border-l-4 border-[#1677FF] pl-3.5 text-sm leading-relaxed text-[#1E293B]">
              A multi-agent AI platform that unifies Inventory, Procurement, Transport,
              Finance, and Operations through an intelligent Orchestrator for end-to-end,
              real-time enterprise coordination.
            </p>
          </div>

          {/* 4-Column Capability Strip */}
          <div className="grid grid-cols-2 divide-x divide-slate-200/80 rounded-2xl border border-white/90 bg-white/80 py-3 shadow-[0_12px_32px_-12px_rgba(22,119,255,0.18)] backdrop-blur-md sm:grid-cols-4">
            {CAPABILITIES.map((cap) => {
              const Icon = cap.icon
              return (
                <div
                  key={cap.label}
                  className="flex flex-col items-center justify-center gap-1.5 px-2.5 text-center"
                >
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#1677FF]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className="whitespace-pre-line text-[11px] font-bold leading-tight text-[#0F172A]">
                    {cap.label}
                  </span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Right Hero Column: Laptop Dashboard + 5 Floating Department Tiles */}
        <div className="relative flex items-center justify-center py-2 lg:col-span-6">
          <div className="relative flex w-full max-w-[600px] items-center justify-center">
            {/* Left Floating Tiles */}
            <div className="z-20 -mr-5 hidden flex-col gap-3 sm:flex">
              <div className="flex w-24 flex-col items-center gap-1 rounded-xl border border-white/40 bg-gradient-to-br from-[#3B82F6] to-[#1D4ED8] p-2.5 text-white shadow-lg">
                <ClipboardList className="h-5 w-5" />
                <span className="text-[11px] font-bold">Inventory</span>
              </div>
              <div className="flex w-24 -translate-x-2 flex-col items-center gap-1 rounded-xl border border-white/40 bg-gradient-to-br from-[#2563EB] to-[#1E40AF] p-2.5 text-white shadow-lg">
                <ShoppingCart className="h-5 w-5" />
                <span className="text-[11px] font-bold">Procurement</span>
              </div>
              <div className="flex w-24 flex-col items-center gap-1 rounded-xl border border-white/40 bg-gradient-to-br from-[#1D4ED8] to-[#172554] p-2.5 text-white shadow-lg">
                <Truck className="h-5 w-5" />
                <span className="text-[11px] font-bold">Transport</span>
              </div>
            </div>

            {/* Laptop Bezel with Dark Navy Dashboard Mockup (Illustrative Preview) */}
            <button
              type="button"
              onClick={onNext}
              title="Illustrative Dashboard Preview — Click to advance"
              className="group relative z-10 w-full max-w-[430px] text-left focus:outline-none"
            >
              <div className="rounded-t-2xl border-[6px] border-[#1E293B] bg-[#061328] p-3 shadow-[0_24px_54px_-14px_rgba(15,23,42,0.45)] transition-transform duration-300 group-hover:scale-[1.01]">
                {/* Top App Bar */}
                <div className="flex items-center justify-between border-b border-white/10 pb-2">
                  <span className="font-display text-xs font-extrabold text-white">
                    AgentOps <span className="text-[#35D5FF]">AI</span>
                  </span>
                  <span className="rounded-full bg-[#1677FF]/25 px-2 py-0.5 text-[9px] font-semibold text-[#5CE1FF]">
                    Illustrative Dashboard Preview
                  </span>
                </div>

                {/* Dashboard Body */}
                <div className="mt-2.5 grid grid-cols-12 gap-2.5">
                  {/* Sidebar */}
                  <div className="col-span-4 space-y-1 border-r border-white/10 pr-2 text-[9px] text-slate-300">
                    <div className="flex items-center gap-1.5 rounded bg-[#1677FF] px-2 py-1 font-bold text-white">
                      <Home className="h-2.5 w-2.5" /> Home
                    </div>
                    <div className="flex items-center gap-1.5 px-2 py-0.5">
                      <ClipboardList className="h-2.5 w-2.5 text-[#5CE1FF]" /> Inventory
                    </div>
                    <div className="flex items-center gap-1.5 px-2 py-0.5">
                      <ShoppingCart className="h-2.5 w-2.5 text-[#5CE1FF]" /> Procurement
                    </div>
                    <div className="flex items-center gap-1.5 px-2 py-0.5">
                      <Truck className="h-2.5 w-2.5 text-[#5CE1FF]" /> Transport
                    </div>
                    <div className="flex items-center gap-1.5 px-2 py-0.5">
                      <Coins className="h-2.5 w-2.5 text-[#5CE1FF]" /> Finance
                    </div>
                    <div className="flex items-center gap-1.5 px-2 py-0.5">
                      <Settings className="h-2.5 w-2.5 text-[#5CE1FF]" /> Operations
                    </div>
                  </div>

                  {/* Main Metrics & Charts Preview */}
                  <div className="col-span-8 space-y-2">
                    <div className="grid grid-cols-3 gap-1.5">
                      <div className="rounded-lg border border-white/10 bg-white/5 p-1.5">
                        <p className="text-[8px] text-slate-400">Agents</p>
                        <p className="font-mono text-xs font-bold text-[#35D5FF]">6 Active</p>
                      </div>
                      <div className="rounded-lg border border-white/10 bg-white/5 p-1.5">
                        <p className="text-[8px] text-slate-400">Graph</p>
                        <p className="font-mono text-xs font-bold text-white">LangGraph</p>
                      </div>
                      <div className="rounded-lg border border-white/10 bg-white/5 p-1.5">
                        <p className="text-[8px] text-slate-400">Control</p>
                        <p className="font-mono text-xs font-bold text-emerald-300">HITL Gate</p>
                      </div>
                    </div>

                    {/* Stylized SVG Performance Wave */}
                    <div className="rounded-xl border border-white/10 bg-[#0B1F3A]/90 p-2">
                      <p className="text-[8px] font-semibold text-slate-300">
                        Operational Performance
                      </p>
                      <svg viewBox="0 0 220 68" className="mt-1 h-16 w-full">
                        <defs>
                          <linearGradient id="waveGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#35D5FF" stopOpacity="0.45" />
                            <stop offset="100%" stopColor="#35D5FF" stopOpacity="0" />
                          </linearGradient>
                        </defs>
                        <path
                          d="M0 54 C 35 48, 55 24, 90 36 C 125 48, 150 18, 185 26 C 200 29, 210 14, 220 12 L220 68 L0 68 Z"
                          fill="url(#waveGrad)"
                        />
                        <path
                          d="M0 54 C 35 48, 55 24, 90 36 C 125 48, 150 18, 185 26 C 200 29, 210 14, 220 12"
                          fill="none"
                          stroke="#35D5FF"
                          strokeWidth="2.5"
                        />
                        <path
                          d="M0 60 C 40 52, 70 42, 110 46 C 145 50, 175 28, 220 24"
                          fill="none"
                          stroke="#818CF8"
                          strokeWidth="1.8"
                          strokeDasharray="3 3"
                        />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
              {/* Laptop Base */}
              <div className="mx-auto h-3 w-[106%] -translate-x-[3%] rounded-b-xl bg-gradient-to-b from-slate-200 to-slate-400 shadow-md" />
            </button>

            {/* Right Floating Tiles */}
            <div className="z-20 -ml-5 hidden flex-col gap-3 sm:flex">
              <div className="flex w-24 flex-col items-center gap-1 rounded-xl border border-white/40 bg-gradient-to-br from-[#2563EB] to-[#1E3A8A] p-2.5 text-white shadow-lg">
                <Coins className="h-5 w-5" />
                <span className="text-[11px] font-bold">Finance</span>
              </div>
              <div className="flex w-24 translate-x-2 flex-col items-center gap-1 rounded-xl border border-white/40 bg-gradient-to-br from-[#1D4ED8] to-[#0F172A] p-2.5 text-white shadow-lg">
                <Settings className="h-5 w-5" />
                <span className="text-[11px] font-bold">Operations</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Row: Team AstraNova & Project at a Glance */}
      <div className="relative z-10 grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Team AstraNova Card */}
        <div className="rounded-2xl border border-white/90 bg-white/85 p-4 shadow-[0_14px_34px_-14px_rgba(15,23,42,0.12)] backdrop-blur-md lg:col-span-6">
          <div className="flex items-center gap-2">
            <Rocket className="h-4 w-4 text-[#1677FF]" />
            <h3 className="font-display text-base font-extrabold text-[#0F172A]">
              Team <span className="text-[#1677FF]">AstraNova</span>
            </h3>
          </div>

          <div className="mt-3 grid grid-cols-3 divide-x divide-slate-200/80 text-center">
            {TEAM_MEMBERS.map((member) => (
              <div key={member.name} className="flex flex-col items-center px-2">
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-full ${
                    member.isLeader
                      ? 'bg-amber-100 text-amber-500'
                      : 'bg-[#EFF6FF] text-[#1677FF]'
                  }`}
                >
                  {member.isLeader ? (
                    <Crown className="h-4 w-4" />
                  ) : (
                    <Users className="h-4 w-4" />
                  )}
                </div>
                <p className="mt-1.5 font-display text-sm font-extrabold text-[#0F172A]">
                  {member.name}
                </p>
                <span
                  className={`mt-1 rounded-full px-3 py-0.5 text-[10px] font-bold ${
                    member.isLeader
                      ? 'bg-[#1677FF] text-white'
                      : 'bg-[#E2ECFA] text-[#1E40AF]'
                  }`}
                >
                  {member.role}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Project at a Glance Card */}
        <div className="rounded-2xl border border-white/90 bg-white/85 p-4 shadow-[0_14px_34px_-14px_rgba(15,23,42,0.12)] backdrop-blur-md lg:col-span-6">
          <div className="flex items-center gap-2">
            <Target className="h-4 w-4 text-[#1677FF]" />
            <h3 className="font-display text-base font-extrabold text-[#174EA6]">
              Project at a Glance
            </h3>
          </div>

          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {GLANCE_ITEMS.map((item) => {
              const Icon = item.icon
              return (
                <div key={item.label} className="flex items-start gap-2.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#1677FF]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold text-[#0F172A]">{item.label}</p>
                    <p className="whitespace-pre-line text-xs font-medium leading-snug text-slate-600">
                      {item.value}
                    </p>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
