import React, { useEffect, useState } from 'react'

export default function MetricCard({
  value,
  decimals = 0,
  prefix = '',
  suffix = '',
  label,
  sublabel,
  accent = '#0E76D6',
  icon: Icon,
}) {
  const [displayValue, setDisplayValue] = useState(value)

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (prefersReduced) {
      setDisplayValue(value)
      return
    }

    let frameId
    let start = null
    const duration = 500

    const tick = (now) => {
      if (start === null) start = now
      const elapsed = Math.max(0, now - start)
      const progress = Math.min(elapsed / duration, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      setDisplayValue(value * eased)
      if (progress < 1) {
        frameId = requestAnimationFrame(tick)
      }
    }

    frameId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frameId)
  }, [value])

  const formatted =
    decimals > 0
      ? displayValue.toFixed(decimals)
      : Math.round(displayValue).toLocaleString()

  return (
    <div className="saas-card-hover relative overflow-hidden rounded-2xl p-4">
      <div
        className="pointer-events-none absolute -right-4 -top-4 h-16 w-16 rounded-full opacity-15 blur-xl"
        style={{ backgroundColor: accent }}
      />
      <div className="flex items-start justify-between gap-2">
        <div>
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
            {label}
          </p>
          <div className="mt-1 font-display text-2xl font-extrabold tracking-tight text-[#0F172A] sm:text-3xl">
            {prefix}
            <span style={{ color: accent }}>{formatted}</span>
            {suffix && (
              <span className="ml-1 text-base font-bold text-slate-600">
                {suffix}
              </span>
            )}
          </div>
          {sublabel && (
            <p className="mt-1 text-xs font-medium text-slate-500">{sublabel}</p>
          )}
        </div>
        {Icon && (
          <div
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50"
            style={{ color: accent }}
          >
            <Icon className="h-4 w-4" />
          </div>
        )}
      </div>
    </div>
  )
}
