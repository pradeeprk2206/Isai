import React, { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from './components/Navbar'
import SlideNavigation from './components/SlideNavigation'
import { SLIDES_META } from './data/presentationData'

import Slide01Intro from './slides/Slide01Intro'
import Slide02Problem from './slides/Slide02Problem'
import Slide03Solution from './slides/Slide03Solution'
import Slide04UVP from './slides/Slide04UVP'
import Slide04Architecture from './slides/Slide04Architecture'
import Slide05Agents from './slides/Slide05Agents'
import Slide06Workflow from './slides/Slide06Workflow'
import Slide09Roadmap from './slides/Slide09Roadmap'
import Slide10Conclusion from './slides/Slide10Conclusion'

export default function App() {
  const [currentSlide, setCurrentSlide] = useState(() => {
    const params = new URLSearchParams(window.location.search)
    const s = parseInt(params.get('slide') || '1', 10)
    if (!Number.isNaN(s) && s >= 1 && s <= SLIDES_META.length) {
      return s - 1
    }
    return 0
  })
  const [direction, setDirection] = useState(1)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const containerRef = useRef(null)

  const totalSlides = SLIDES_META.length

  const goToSlide = useCallback(
    (index) => {
      const clamped = Math.max(0, Math.min(totalSlides - 1, index))
      if (clamped === currentSlide) return
      setDirection(clamped > currentSlide ? 1 : -1)
      setCurrentSlide(clamped)
    },
    [currentSlide, totalSlides]
  )

  const handleNext = useCallback(() => {
    if (currentSlide < totalSlides - 1) {
      setDirection(1)
      setCurrentSlide((s) => s + 1)
    }
  }, [currentSlide, totalSlides])

  const handlePrev = useCallback(() => {
    if (currentSlide > 0) {
      setDirection(-1)
      setCurrentSlide((s) => s - 1)
    }
  }, [currentSlide])

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await (containerRef.current || document.documentElement).requestFullscreen()
      } else {
        await document.exitFullscreen()
      }
    } catch {
      // Ignore fullscreen denial in restricted environments
    }
  }, [])

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement))
    }
    document.addEventListener('fullscreenchange', onFsChange)
    return () => document.removeEventListener('fullscreenchange', onFsChange)
  }, [])

  useEffect(() => {
    const handleKeyDown = (e) => {
      const tag = e.target?.tagName?.toLowerCase()
      if (tag === 'input' || tag === 'textarea' || e.target?.isContentEditable) {
        return
      }

      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault()
        handleNext()
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault()
        handlePrev()
      } else if (e.key === ' ') {
        e.preventDefault()
        handleNext()
      } else if (e.key === 'Home') {
        e.preventDefault()
        goToSlide(0)
      } else if (e.key === 'End') {
        e.preventDefault()
        goToSlide(totalSlides - 1)
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault()
        toggleFullscreen()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleNext, handlePrev, goToSlide, totalSlides, toggleFullscreen])

  const renderSlide = () => {
    switch (currentSlide) {
      case 0:
        return <Slide01Intro onNext={handleNext} onGoArchitecture={() => goToSlide(4)} />
      case 1:
        return <Slide02Problem />
      case 2:
        return <Slide03Solution />
      case 3:
        return <Slide04UVP />
      case 4:
        return <Slide04Architecture />
      case 5:
        return <Slide05Agents />
      case 6:
        return <Slide06Workflow />
      case 7:
        return <Slide09Roadmap />
      case 8:
        return <Slide10Conclusion onRestart={() => goToSlide(0)} />
      default:
        return <Slide01Intro onNext={handleNext} onGoArchitecture={() => goToSlide(4)} />
    }
  }

  return (
    <div
      ref={containerRef}
      className="subtle-grid-bg flex h-screen w-screen flex-col overflow-hidden bg-[#F1F5F9] text-[#0F172A]"
    >
      <Navbar
        currentSlide={currentSlide}
        totalSlides={totalSlides}
        onSelectSlide={goToSlide}
        isFullscreen={isFullscreen}
        onToggleFullscreen={toggleFullscreen}
        slidesMeta={SLIDES_META}
      />

      <main className="relative flex flex-1 items-center justify-center overflow-hidden p-2 sm:p-3 lg:p-4">
        <div className="relative flex h-full w-full max-w-[1520px] items-stretch justify-center">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.section
              key={currentSlide}
              custom={direction}
              initial={{ opacity: 0, x: direction > 0 ? 24 : -24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction > 0 ? -24 : 24 }}
              transition={{ duration: 0.24, ease: 'easeOut' }}
              className="stage-surface flex h-full w-full overflow-y-auto rounded-3xl border border-slate-200/90 shadow-[0_24px_60px_-20px_rgba(15,23,42,0.12)]"
            >
              {renderSlide()}
            </motion.section>
          </AnimatePresence>
        </div>
      </main>

      <SlideNavigation
        currentSlide={currentSlide}
        totalSlides={totalSlides}
        slideTitle={SLIDES_META[currentSlide].label}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </div>
  )
}
