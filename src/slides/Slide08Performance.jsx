import React from 'react'
import {
  ShieldCheck,
  Clock,
  Target,
  Activity,
  CheckCircle2,
  XCircle,
  Edit3,
  AlertCircle,
} from 'lucide-react'
import MetricCard from '../components/MetricCard'
import ChartSection from '../components/ChartSection'
import ApprovalShield3DScene from '../components/scenes/ApprovalShield3DScene'
import { APPROVAL_RULES, PROTOTYPE_METRICS } from '../data/presentationData'

const TONE_CLASSES = {
  emerald: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  blue: 'border-[#BFDBFE] bg-[#EFF6FF] text-[#0E76D6]',
  purple: 'border-purple-200 bg-purple-50 text-purple-700',
  amber: 'border-amber-200 bg-amber-50 text-amber-800',
}

export default function Slide08Performance() {
  return (
    <div className="flex min-h-full w-full flex-col justify-between gap-3.5 px-6 py-5 sm:px-10 sm:py-6">
      {/* Header */}
      <div className="flex flex-col gap-1.5">
        <span className="slide-pill w-fit">Slide 08 · Human Approval &amp; Results</span>
        <div className="flex flex-col justify-between gap-2 lg:flex-row lg:items-end">
          <h2 className="font-display text-3xl font-extrabold text-[#0F172A] lg:text-4xl">
            Human Governance with{' '}
            <span className="text-[#0E76D6]">Measurable Performance</span>
          </h2>
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3.5 py-1.5 text-xs font-semibold text-amber-800">
            <AlertCircle className="h-4 w-4 shrink-0 text-amber-600" />
            Prototype evaluation metrics (not independently validated production results)
          </span>
        </div>
      </div>

      {/* Main Split */}
      <div className="grid flex-1 grid-cols-1 items-stretch gap-5 lg:grid-cols-12">
        {/* Section A: Human Approval Governance + Dark 3D Shield */}
        <div className="flex flex-col justify-between gap-3.5 lg:col-span-5">
          <div className="saas-card rounded-2xl p-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-sm font-extrabold uppercase tracking-wider text-[#0E76D6]">
                Section A · Human Approval Matrix
              </h3>
              <span className="text-xs font-medium text-slate-500">Authority Tiers</span>
            </div>

            <div className="mt-2.5 space-y-1.5">
              {APPROVAL_RULES.map((rule) => (
                <div
                  key={rule.tier}
                  className="flex items-center justify-between gap-2 rounded-xl border border-slate-200 bg-slate-50/80 px-3 py-2"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#0F172A] sm:text-sm">
                      {rule.tier}
                    </p>
                    <p className="text-[11px] text-slate-600">{rule.condition}</p>
                  </div>
                  <span
                    className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${
                      TONE_CLASSES[rule.tone]
                    }`}
                  >
                    {rule.authority}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-2.5 border-t border-slate-100 pt-2.5">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                Approval Centre Actions (Illustrative Controls)
              </p>
              <div className="mt-1.5 flex flex-wrap gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                  <CheckCircle2 className="h-3.5 w-3.5" /> Approve
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-3 py-1 text-xs font-bold text-red-700">
                  <XCircle className="h-3.5 w-3.5" /> Reject
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BFDBFE] bg-[#EFF6FF] px-3 py-1 text-xs font-bold text-[#0E76D6]">
                  <Edit3 className="h-3.5 w-3.5" /> Request Modification
                </span>
              </div>
            </div>
          </div>

          <div className="console-frame flex h-[175px] flex-col justify-between overflow-hidden rounded-3xl p-3.5 text-white lg:flex-1">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#5CE1FF]">
                3D Human-in-the-Loop Governance Shield
              </span>
              <span className="text-xs text-slate-300">Drag to inspect</span>
            </div>
            <div className="relative flex-1">
              <ApprovalShield3DScene />
            </div>
          </div>
        </div>

        {/* Section B: Prototype Performance KPIs & Charts */}
        <div className="flex flex-col justify-between gap-3.5 lg:col-span-7">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            <MetricCard
              value={PROTOTYPE_METRICS.otif}
              decimals={1}
              suffix="%"
              label="OTIF Delivery"
              sublabel="On Time In Full"
              accent="#16A34A"
              icon={Target}
            />
            <MetricCard
              value={PROTOTYPE_METRICS.anomalyPrecision}
              suffix="%"
              label="Anomaly Precision"
              sublabel="Recorded evaluation"
              accent="#0E76D6"
              icon={ShieldCheck}
            />
            <MetricCard
              value={PROTOTYPE_METRICS.anomalyRecall}
              suffix="%"
              label="Anomaly Recall"
              sublabel="Recorded evaluation"
              accent="#0284C7"
              icon={Activity}
            />
            <MetricCard
              value={PROTOTYPE_METRICS.avgResponseMs}
              suffix="ms"
              label="Avg Response"
              sublabel={`${PROTOTYPE_METRICS.recordedExecutions} executions`}
              accent="#7C3AED"
              icon={Clock}
            />
          </div>

          {/* Charts Row */}
          <div className="grid flex-1 grid-cols-1 gap-3.5 md:grid-cols-2">
            <div className="saas-card flex flex-col justify-between rounded-2xl p-4">
              <div>
                <h4 className="font-display text-base font-bold text-[#0F172A]">
                  Prototype Performance Breakdown
                </h4>
                <p className="text-xs text-slate-500">
                  Measured across {PROTOTYPE_METRICS.recordedExecutions} recorded executions
                </p>
              </div>
              <ChartSection mode="performance" />
            </div>

            <div className="saas-card flex flex-col justify-between rounded-2xl p-4">
              <div>
                <h4 className="font-display text-base font-bold text-[#0F172A]">
                  Anomaly Detection Evaluation Set
                </h4>
                <p className="text-xs text-slate-500">
                  44 True Positives • 0 False Positives • 0 False Negatives
                </p>
              </div>
              <ChartSection mode="confusion" />
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs leading-relaxed text-slate-600">
            <span className="font-bold text-[#0F172A]">Evaluation Scope Note:</span> These
            figures describe the recorded prototype evaluation set ({PROTOTYPE_METRICS.recordedExecutions}{' '}
            executions; {PROTOTYPE_METRICS.truePositives} true positives,{' '}
            {PROTOTYPE_METRICS.falsePositives} false positives,{' '}
            {PROTOTYPE_METRICS.falseNegatives} false negatives) and are not independently
            validated production benchmarks.
          </div>
        </div>
      </div>
    </div>
  )
}
