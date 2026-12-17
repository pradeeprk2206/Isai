import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float, Line } from '@react-three/drei'
import * as THREE from 'three'
import ThreeDScene, { usePrefersReducedMotion } from '../ThreeDScene'
import LabelSprite from './LabelSprite'

const SILOS = [
  { label: 'Inventory', pos: [-1.8, 1.25, 0.3], unifiedPos: [-1.25, 0.9, 0.2], color: '#1677FF' },
  { label: 'Procurement', pos: [1.85, 1.1, -0.3], unifiedPos: [1.25, 0.9, -0.2], color: '#22C55E' },
  { label: 'Transport', pos: [1.75, -1.25, 0.3], unifiedPos: [1.25, -0.9, 0.2], color: '#F59E0B' },
  { label: 'Finance', pos: [-1.75, -1.2, -0.3], unifiedPos: [-1.25, -0.9, -0.2], color: '#A855F7' },
  { label: 'Operations', pos: [0, 0.1, 0.95], unifiedPos: [0, 0, 0.4], color: '#EC4899' },
]

function SilosSceneContent({ unified, reducedMotion }) {
  const groupRef = useRef()

  useFrame(({ clock, pointer }) => {
    if (reducedMotion || !groupRef.current) return
    const t = clock.getElapsedTime()
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      pointer.x * 0.25 + Math.sin(t * 0.45) * 0.16,
      0.05
    )
    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      -pointer.y * 0.14,
      0.05
    )
  })

  return (
    <group ref={groupRef}>
      {SILOS.map((a, i) =>
        SILOS.slice(i + 1).map((b, j) => {
          const pA = unified ? a.unifiedPos : a.pos
          const pB = unified ? b.unifiedPos : b.pos
          return (
            <Line
              key={`${i}-${j}`}
              points={[pA, pB]}
              color={unified ? '#35D5FF' : '#EF4444'}
              dashed={!unified}
              dashScale={4}
              dashSize={0.22}
              gapSize={0.2}
              lineWidth={unified ? 2 : 1.3}
              transparent
              opacity={unified ? 0.72 : 0.45}
            />
          )
        })
      )}

      {SILOS.map((silo) => {
        const pos = unified ? silo.unifiedPos : silo.pos
        return (
          <Float key={silo.label} speed={reducedMotion ? 0 : 1.5} floatIntensity={0.18}>
            <group position={pos}>
              <mesh>
                <boxGeometry args={[0.78, 0.62, 0.62]} />
                <meshPhysicalMaterial
                  color="#0E2750"
                  emissive={silo.color}
                  emissiveIntensity={unified ? 0.45 : 0.28}
                  metalness={0.75}
                  roughness={0.22}
                  clearcoat={0.8}
                />
              </mesh>
              <mesh>
                <boxGeometry args={[0.82, 0.66, 0.66]} />
                <meshBasicMaterial
                  color={unified ? '#35D5FF' : silo.color}
                  wireframe
                  transparent
                  opacity={0.45}
                />
              </mesh>
              <LabelSprite
                text={unified ? silo.label : `${silo.label} Silo`}
                position={[0, -0.58, 0]}
                accent={unified ? '#35D5FF' : '#F87171'}
                active={unified}
                scale={[1.6, 0.38, 1]}
              />
            </group>
          </Float>
        )
      })}
    </group>
  )
}

function ProblemFallback() {
  return (
    <div className="flex h-full w-full flex-wrap items-center justify-center gap-3 p-4">
      {SILOS.map((s) => (
        <div
          key={s.label}
          className="rounded-lg border border-red-400/40 bg-[#0B1F3A] px-3 py-2 text-xs font-semibold text-white"
        >
          {s.label} Silo
        </div>
      ))}
    </div>
  )
}

export default function Problem3DScene({ unified = false }) {
  const reducedMotion = usePrefersReducedMotion()
  return (
    <ThreeDScene cameraPosition={[0, 0, 6.4]} fov={43} minHeight={260} fallback={<ProblemFallback />}>
      <SilosSceneContent unified={unified} reducedMotion={reducedMotion} />
    </ThreeDScene>
  )
}
