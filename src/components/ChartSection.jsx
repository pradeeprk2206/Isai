import React from 'react'
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
  CartesianGrid,
  LabelList,
} from 'recharts'
import { PROTOTYPE_METRICS } from '../data/presentationData'

const PERFORMANCE_DATA = [
  { name: 'Anomaly Precision', value: PROTOTYPE_METRICS.anomalyPrecision, label: '100%', fill: '#0E76D6' },
  { name: 'Anomaly Recall', value: PROTOTYPE_METRICS.anomalyRecall, label: '100%', fill: '#35D5FF' },
  { name: 'OTIF Delivery', value: PROTOTYPE_METRICS.otif, label: '69.2%', fill: '#16A34A' },
]

const CONFUSION_DATA = [
  { name: 'True Positives', count: PROTOTYPE_METRICS.truePositives, label: '44', fill: '#0E76D6' },
  { name: 'False Positives', count: PROTOTYPE_METRICS.falsePositives, label: '0', fill: '#F59E0B' },
  { name: 'False Negatives', count: PROTOTYPE_METRICS.falseNegatives, label: '0', fill: '#EF4444' },
]

function CustomTooltip({ active, payload, suffix = '' }) {
  if (!active || !payload || !payload.length) return null
  const item = payload[0]
  return (
    <div className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs shadow-lg">
      <p className="font-semibold text-[#0F172A]">{item.payload.name}</p>
      <p className="mt-0.5 font-mono font-bold text-[#0E76D6]">
        {item.value}
        {suffix}
      </p>
    </div>
  )
}

export default function ChartSection({ mode = 'performance' }) {
  if (mode === 'confusion') {
    return (
      <div className="h-[220px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={CONFUSION_DATA}
            margin={{ top: 24, right: 16, left: -14, bottom: 4 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" vertical={false} />
            <XAxis
              dataKey="name"
              tick={{ fill: '#334155', fontSize: 12, fontWeight: 600 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              domain={[0, 50]}
              tick={{ fill: '#64748B', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(14,118,214,0.05)' }} />
            <Bar dataKey="count" radius={[8, 8, 0, 0]} barSize={46} isAnimationActive={false}>
              <LabelList
                dataKey="label"
                position="top"
                fill="#0F172A"
                fontSize={13}
                fontWeight={800}
              />
              {CONFUSION_DATA.map((entry) => (
                <Cell key={entry.name} fill={entry.fill} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    )
  }

  return (
    <div className="h-[220px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={PERFORMANCE_DATA}
          layout="vertical"
          margin={{ top: 10, right: 48, left: 8, bottom: 8 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" horizontal={false} />
          <XAxis
            type="number"
            domain={[0, 100]}
            tick={{ fill: '#64748B', fontSize: 11 }}
            axisLine={false}
            tickLine={false}
            unit="%"
          />
          <YAxis
            type="category"
            dataKey="name"
            width={126}
            tick={{ fill: '#0F172A', fontSize: 12, fontWeight: 600 }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip suffix="%" />} cursor={{ fill: 'rgba(14,118,214,0.05)' }} />
          <Bar dataKey="value" radius={[0, 8, 8, 0]} barSize={22} isAnimationActive={false}>
            <LabelList
              dataKey="label"
              position="right"
              fill="#0F172A"
              fontSize={13}
              fontWeight={800}
            />
            {PERFORMANCE_DATA.map((entry) => (
              <Cell key={entry.name} fill={entry.fill} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
