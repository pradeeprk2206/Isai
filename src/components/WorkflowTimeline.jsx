import React, { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Line } from '@react-three/drei'
import * as THREE from 'three'
import ThreeDScene, { usePrefersReducedMotion } from './ThreeDScene'
import LabelSprite from './scenes/LabelSprite'

const STATIONS = [
  { id: 0, label: 'Order Intake', pos: [-3.4, 0.22, 0], color: '#35D5FF' },
  { id: 1, label: 'Warehouse', pos: [-1.7, -0.22, -0.18], color: '#1677FF' },
  { id: 2, label: 'Procurement', pos: [0, 0.26, 0.18], color: '#22C55E' },
  { id: 3, label: 'Finance Guard', pos: [1.7, -0.22, -0.18], color: '#A855F7' },
  { id: 4, label: 'Transport & Ops', pos: [3.4, 0.22, 0], color: '#F59E0B' },
]

function SupplyChainSceneContent({ activeStepIndex, reducedMotion }) {
  const groupRef = useRef()
  const packageRef = useRef()

  const curve = useMemo(
    () =>
      new THREE.CatmullRomCurve3(
        STATIONS.map((s) => new THREE.Vector3(...s.pos))
      ),
    []
  )

  const linePoints = useMemo(() => curve.getPoints(72).map((p) => [p.x, p.y, p.z]), [curve])

  useFrame(({ clock, pointer }) => {
    if (groupRef.current && !reducedMotion) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        pointer.x * 0.08,
        0.05
      )
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        0.18 - pointer.y * 0.05,
        0.05
      )
    }

    if (packageRef.current) {
      const targetT = Math.min(1, Math.max(0, activeStepIndex / 8))
      const t = reducedMotion
        ? targetT
        : Math.min(1, Math.max(0, targetT + Math.sin(clock.getElapsedTime() * 1.6) * 0.01))
      const pt = curve.getPointAt(t)
      packageRef.current.position.lerp(
        new THREE.Vector3(pt.x, pt.y + 0.56, pt.z),
        0.14
      )
      if (!reducedMotion) {
        packageRef.current.rotation.y = clock.getElapsedTime() * 1.4
      }
    }
  })

  const activeStation =
    activeStepIndex <= 1
      ? 0
      : activeStepIndex === 2
      ? 1
      : activeStepIndex === 3
      ? 2
      : activeStepIndex === 5 || activeStepIndex === 6
      ? 3
      : 4

  return (
    <group ref={groupRef} rotation={[0.18, 0, 0]}>
      <Line points={linePoints} color="#35D5FF" lineWidth={2.5} transparent opacity={0.65} />

      {STATIONS.map((station, idx) => {
        const isCurrent = idx === activeStation
        return (
          <group key={station.id} position={station.pos}>
            {/* Hexagonal Pedestal */}
            <mesh position={[0, -0.28, 0]}>
              <cylinderGeometry args={[0.54, 0.62, 0.22, 6]} />
              <meshPhysicalMaterial
                color="#0B2246"
                emissive={station.color}
                emissiveIntensity={isCurrent ? 0.5 : 0.14}
                metalness={0.75}
                roughness={0.25}
              />
            </mesh>

            {/* Building / Stage Block */}
            <mesh position={[0, 0.08, 0]} scale={isCurrent ? 1.18 : 1}>
              <boxGeometry args={[0.48, 0.48, 0.48]} />
              <meshPhysicalMaterial
                color={station.color}
                emissive={station.color}
                emissiveIntensity={isCurrent ? 0.55 : 0.2}
                metalness={0.6}
                roughness={0.22}
                clearcoat={0.8}
              />
            </mesh>

            {/* Cleanly Spaced Sprite Label Underneath */}
            <LabelSprite
              text={station.label}
              position={[0, -0.82, 0]}
              accent={station.color}
              active={isCurrent}
              scale={[1.85, 0.42, 1]}
            />
          </group>
        )
      })}

      {/* Animated Glowing Order Cargo Box */}
      <group ref={packageRef} position={[-4.2, 0.81, 0]}>
        <mesh>
          <boxGeometry args={[0.38, 0.38, 0.38]} />
          <meshPhysicalMaterial
            color="#FFFFFF"
            emissive="#35D5FF"
            emissiveIntensity={0.65}
            metalness={0.4}
            roughness={0.18}
          />
        </mesh>
        <LabelSprite
          text="500 Laptops"
          position={[0, 0.52, 0]}
          accent="#35D5FF"
          active
          scale={[1.55, 0.36, 1]}
        />
      </group>
    </group>
  )
}

function WorkflowFallback({ activeStepIndex }) {
  return (
    <div className="flex h-full w-full items-center justify-between gap-2 rounded-xl border border-[#35D5FF]/20 bg-[#0B1F3A]/60 px-4 py-3">
      {STATIONS.map((s, i) => (
        <div key={s.id} className="flex flex-col items-center gap-1 text-center">
          <div
            className={`h-3 w-3 rounded-full ${
              i <= Math.floor(activeStepIndex / 2) ? 'bg-[#35D5FF]' : 'bg-white/20'
            }`}
          />
          <span className="text-xs text-[#EEF5FF]">{s.label}</span>
        </div>
      ))}
    </div>
  )
}

export default function WorkflowTimeline({ activeStepIndex }) {
  const reducedMotion = usePrefersReducedMotion()
  return (
    <ThreeDScene
      cameraPosition={[0, 0.22, 4.75]}
      fov={40}
      minHeight={210}
      fallback={<WorkflowFallback activeStepIndex={activeStepIndex} />}
    >
      <SupplyChainSceneContent
        activeStepIndex={activeStepIndex}
        reducedMotion={reducedMotion}
      />
    </ThreeDScene>
  )
}
