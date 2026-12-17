import React, { useState } from 'react'
import { CheckCircle2 } from 'lucide-react'
import AgentNetwork from '../components/AgentNetwork'
import { SIX_AGENTS } from '../data/presentationData'

const KEY_CAPABILITIES = [
  'Automated workflow coordination',
  'AI-powered decision support',
  'Statistical business analysis',
  'Human-controlled approvals',
  'Centralised real-time monitoring',
]

export default function Slide03Solution() {
  const [selectedId, setSelectedId] = useState('orchestrator')
  const [hoveredId, setHoveredId] = useState(null)

  const activeId = hoveredId || selectedId
  const activeAgent = SIX_AGENTS.find((a) => a.id === activeId) || SIX_AGENTS[0]

  return (
    <div className="flex min-h-full w-full flex-col justify-between gap-4 px-6 py-5 sm:px-10 sm:py-6">
      {/* Header */}
      <div className="flex flex-col gap-1.5">
        <span className="slide-pill w-fit">Slide 03 · Proposed Solution</span>
        <div className="flex flex-col justify-between gap-2 lg:flex-row lg:items-end">
          <h2 className="font-display text-3xl font-extrabold text-[#0F172A] lg:text-4xl">
            One Intelligent Platform.{' '}
            <span className="text-[#0E76D6]">Six Specialised Agents.</span>
          </h2>
          <p className="max-w-xl text-sm text-slate-600">
            A central Orchestrator Agent coordinates five domain specialists while keeping
            human approvers in control of high-value or flagged decisions.
          </p>
        </div>
      </div>

      {/* Main Split */}
      <div className="grid flex-1 grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
        {/* Left: Agent Matrix + Capabilities */}
        <div className="flex flex-col justify-between gap-3.5 lg:col-span-6">
          <div className="saas-card overflow-hidden rounded-2xl">
            <div className="grid grid-cols-12 border-b border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#0E76D6]">
              <div className="col-span-4">Agent</div>
              <div className="col-span-8">Main Responsibility</div>
            </div>
            <div className="divide-y divide-slate-100">
              {SIX_AGENTS.map((agent) => {
                const isActive = agent.id === activeId
                return (
                  <button
                    key={agent.id}
                    type="button"
                    onMouseEnter={() => setHoveredId(agent.id)}
                    onMouseLeave={() => setHoveredId(null)}
                    onClick={() => setSelectedId(agent.id)}
                    className={`grid w-full grid-cols-12 items-center px-4 py-3 text-left transition-colors ${
                      isActive ? 'bg-[#EFF6FF]' : 'hover:bg-slate-50'
                    }`}
                  >
                    <div className="col-span-4 flex items-center gap-2.5 pr-2">
                      <span
                        className="h-3 w-3 shrink-0 rounded-full"
                        style={{ backgroundColor: agent.color }}
                      />
                      <span
                        className={`text-sm font-bold ${
                          agent.isCentral ? 'text-[#0E76D6]' : 'text-[#0F172A]'
                        }`}
                      >
                        {agent.shortName}
                      </span>
                    </div>
                    <div className="col-span-8 text-sm text-slate-600">
                      {agent.summary}
                    </div>
                  </button>
                )
              })}
            </div>
          </div>

          <div className="saas-card rounded-2xl p-4">
            <p className="text-xs font-extrabold uppercase tracking-wider text-[#0E76D6]">
              Core Platform Capabilities
            </p>
            <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {KEY_CAPABILITIES.map((cap) => (
                <div key={cap} className="flex items-center gap-2 text-sm font-medium text-[#0F172A]">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0E76D6]" />
                  <span>{cap}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Dark Navy Embedded 3D Network */}
        <div className="console-frame flex h-[400px] flex-col justify-between overflow-hidden rounded-3xl p-4 text-white lg:col-span-6 lg:h-auto">
          <div className="flex items-center justify-between gap-2">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#5CE1FF]">
                Interactive 3D Orchestration Hub
              </span>
              <p className="text-xs text-slate-300">
                Click or hover any 3D node • Drag to rotate
              </p>
            </div>
            <span
              className="rounded-full border px-3 py-1 text-xs font-bold text-white"
              style={{
                borderColor: activeAgent.color,
                backgroundColor: `${activeAgent.color}30`,
              }}
            >
              {activeAgent.name}
            </span>
          </div>

          <div className="relative flex-1">
            <AgentNetwork
              selectedAgentId={selectedId}
              hoveredAgentId={hoveredId}
              onSelectAgent={setSelectedId}
              onHoverAgent={setHoveredId}
            />
          </div>

          <div className="rounded-2xl border border-white/15 bg-[#061328]/90 p-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-bold text-white">{activeAgent.name}</span>
              <span className="text-xs font-medium text-slate-300">{activeAgent.role}</span>
            </div>
            <p className="mt-1 text-sm text-slate-200">
              Output: <span className="font-semibold text-[#35D5FF]">{activeAgent.output}</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
