import React, { Component, Suspense, useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }

  static getDerivedStateFromError() {
    return { hasError: true }
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback
    }
    return this.props.children
  }
}

function checkWebGLSupport() {
  if (typeof window === 'undefined') return false
  try {
    const canvas = document.createElement('canvas')
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    )
  } catch {
    return false
  }
}

export function usePrefersReducedMotion() {
  const [reduced, setReduced] = useState(false)
  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(mq.matches)
    const handler = (e) => setReduced(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])
  return reduced
}

export function StudioLighting() {
  return (
    <>
      <ambientLight intensity={0.45} color="#B8D4FF" />
      <hemisphereLight args={['#60A5FA', '#040D1D', 0.6]} />
      <directionalLight position={[6, 8, 6]} intensity={2.2} color="#FFFFFF" />
      <directionalLight position={[-6, -4, 4]} intensity={1.1} color="#35D5FF" />
      <pointLight position={[0, 4, -5]} intensity={1.5} color="#1677FF" />
    </>
  )
}

export default function ThreeDScene({
  children,
  fallback,
  cameraPosition = [0, 0, 6.5],
  fov = 42,
  enableOrbit = true,
  className = '',
  minHeight = 240,
}) {
  const [webglReady, setWebglReady] = useState(true)

  useEffect(() => {
    setWebglReady(checkWebGLSupport())
  }, [])

  if (!webglReady) {
    return (
      <div
        className={`relative h-full w-full ${className}`}
        style={{ minHeight }}
      >
        {fallback}
      </div>
    )
  }

  return (
    <div
      className={`relative h-full w-full ${className}`}
      style={{ minHeight }}
    >
      <WebGLErrorBoundary fallback={fallback}>
        <Suspense fallback={fallback}>
          <Canvas
            dpr={[1, 2]}
            camera={{ position: cameraPosition, fov }}
            resize={{ scroll: false, debounce: { scroll: 50, resize: 0 } }}
            gl={{
              antialias: true,
              alpha: true,
              preserveDrawingBuffer: true,
              powerPreference: 'high-performance',
              toneMappingExposure: 1.1,
            }}
            style={{ width: '100%', height: '100%', background: 'transparent' }}
          >
            <StudioLighting />
            {children}
            {enableOrbit && (
              <OrbitControls
                enableZoom={false}
                enablePan={false}
                enableDamping
                dampingFactor={0.07}
                rotateSpeed={0.65}
                maxPolarAngle={Math.PI * 0.72}
                minPolarAngle={Math.PI * 0.28}
              />
            )}
          </Canvas>
        </Suspense>
      </WebGLErrorBoundary>
    </div>
  )
}
