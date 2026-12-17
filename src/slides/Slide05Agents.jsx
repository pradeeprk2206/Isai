import React, { useState } from 'react'
import {
  Cpu,
  Boxes,
  ShoppingBag,
  Truck,
  Landmark,
  Activity,
  Info,
} from 'lucide-react'
import AgentNetwork from '../components/AgentNetwork'
import { SIX_AGENTS } from '../data/presentationData'

const AGENT_ICONS = {
  orchestrator: Cpu,
  inventory: Boxes,
  procurement: ShoppingBag,
  transport: Truck,
  finance: Landmark,
  operations: Activity,
}

export default function Slide05Agents() {
  const [selectedId, setSelectedId] = useState('orchestrator')
  const [hoveredId, setHoveredId] = useState(null)

  const activeId = hoveredId || selectedId
  const activeAgent = SIX_AGENTS.find((a) => a.id === activeId) || SIX_AGENTS[0]
  const ActiveIcon = AGENT_ICONS[activeAgent.id]

  return (
    <div className="flex min-h-full w-full flex-col justify-between gap-3.5 px-6 py-5 sm:px-10 sm:py-6">
      {/* Header */}
      <div className="flex flex-col gap-1.5">
        <span className="slide-pill w-fit">Slide 06 · Six-Agent Intelligence</span>
        <div className="flex flex-col justify-between gap-2 lg:flex-row lg:items-end">
          <h2 className="font-display text-3xl font-extrabold text-[#0F172A] lg:text-4xl">
            Six Specialised Agents.{' '}
            <span className="text-[#0E76D6]">One Coordinated Workflow.</span>
          </h2>
          <p className="max-w-xl text-sm text-slate-600">
            Each agent owns a clear operational boundary. Reporting and analytics are
            platform capabilities—not a seventh agent.
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid flex-1 grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
        {/* Left: 6 Agent Cards Grid */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-7">
          {SIX_AGENTS.map((agent) => {
            const Icon = AGENT_ICONS[agent.id]
            const isSelected = agent.id === activeId
            return (
              <button
                key={agent.id}
                type="button"
                onMouseEnter={() => setHoveredId(agent.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => setSelectedId(agent.id)}
                className={`saas-card flex flex-col justify-between rounded-2xl p-4 text-left transition-all ${
                  isSelected
                    ? 'border-[#0E76D6] bg-[#EFF6FF]/60 shadow-md ring-1 ring-[#0E76D6]/20'
                    : 'hover:border-slate-300'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <div
                        className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200"
                        style={{
                          backgroundColor: `${agent.color}18`,
                          color: agent.color === '#35D5FF' ? '#0E76D6' : agent.color,
                        }}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      <div>
                        <h3 className="font-display text-base font-bold text-[#0F172A]">
                          {agent.name}
                        </h3>
                        <p className="text-xs font-medium text-slate-500">{agent.role}</p>
                      </div>
                    </div>
                    {agent.isCentral && (
                      <span className="rounded-full bg-[#0E76D6] px-2.5 py-0.5 text-[11px] font-bold text-white">
                        Central Hub
                      </span>
                    )}
                  </div>

                  <p className="mt-2.5 text-sm leading-snug text-slate-600">
                    {agent.summary}
                  </p>
                </div>

                <div className="mt-3 border-t border-slate-100 pt-2 text-xs">
                  <span className="font-semibold text-slate-500">Output: </span>
                  <span className="font-bold text-[#0E76D6]">{agent.output}</span>
                </div>
              </button>
            )
          })}
        </div>

        {/* Right: Dark Navy 3D Network + White Deep Inspector */}
        <div className="flex flex-col justify-between gap-3 lg:col-span-5">
          <div className="console-frame flex h-[280px] flex-1 flex-col justify-between overflow-hidden rounded-3xl p-4 text-white lg:h-auto">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#5CE1FF]">
                3D Agent Topology
              </span>
              <span className="text-xs text-slate-300">Click node or card</span>
            </div>
            <div className="relative flex-1">
              <AgentNetwork
                selectedAgentId={selectedId}
                hoveredAgentId={hoveredId}
                onSelectAgent={setSelectedId}
                onHoverAgent={setHoveredId}
              />
            </div>
          </div>

          <div className="saas-card rounded-2xl p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <ActiveIcon
                  className="h-5 w-5"
                  style={{
                    color: activeAgent.color === '#35D5FF' ? '#0E76D6' : activeAgent.color,
                  }}
                />
                <h4 className="font-display text-base font-bold text-[#0F172A]">
                  {activeAgent.name} — Responsibilities
                </h4>
              </div>
              <span className="rounded-full bg-slate-100 px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-600">
                {activeAgent.tech}
              </span>
            </div>
            <ul className="mt-2.5 space-y-1.5">
              {activeAgent.responsibilities.map((r) => (
                <li key={r} className="flex items-start gap-2 text-xs text-slate-700 sm:text-sm">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0E76D6]" />
                  <span>{r}</span>
                </li>
              ))}
            </ul>
            <div className="mt-3 flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-medium text-slate-600">
              <Info className="h-4 w-4 shrink-0 text-[#0E76D6]" />
              <span>
                Analytics &amp; reporting are platform capabilities, not a 7th agent.
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
