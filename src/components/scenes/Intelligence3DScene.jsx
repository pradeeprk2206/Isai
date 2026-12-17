import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float, Line } from '@react-three/drei'
import * as THREE from 'three'
import ThreeDScene, { usePrefersReducedMotion } from '../ThreeDScene'
import LabelSprite from './LabelSprite'

function IntelligenceSceneContent({ reducedMotion }) {
  const groupRef = useRef()
  const brainRef = useRef()
  const gearRef = useRef()
  const pulseLeft = useRef()
  const pulseRight = useRef()

  useFrame(({ clock, pointer }) => {
    const t = clock.getElapsedTime()
    if (!reducedMotion) {
      if (groupRef.current) {
        groupRef.current.rotation.y = THREE.MathUtils.lerp(
          groupRef.current.rotation.y,
          pointer.x * 0.2,
          0.05
        )
        groupRef.current.rotation.x = THREE.MathUtils.lerp(
          groupRef.current.rotation.x,
          -pointer.y * 0.12,
          0.05
        )
      }
      if (brainRef.current) brainRef.current.rotation.y = t * 0.45
      if (gearRef.current) gearRef.current.rotation.z = -t * 0.55
      if (pulseLeft.current) {
        const p = (t * 0.65) % 1
        pulseLeft.current.position.set(
          THREE.MathUtils.lerp(-2.15, 0, p),
          Math.sin(p * Math.PI) * 0.28,
          0
        )
      }
      if (pulseRight.current) {
        const p = (t * 0.65 + 0.5) % 1
        pulseRight.current.position.set(
          THREE.MathUtils.lerp(2.15, 0, p),
          Math.sin(p * Math.PI) * 0.28,
          0
        )
      }
    }
  })

  return (
    <group ref={groupRef}>
      {/* Left: Gemini LLM Reasoning Core */}
      <group position={[-2.15, 0, 0]}>
        <Float speed={reducedMotion ? 0 : 1.5} floatIntensity={0.18}>
          <mesh ref={brainRef}>
            <dodecahedronGeometry args={[0.76, 1]} />
            <meshBasicMaterial color="#C084FC" wireframe transparent opacity={0.55} />
          </mesh>
          <mesh>
            <icosahedronGeometry args={[0.48, 1]} />
            <meshPhysicalMaterial
              color="#9333EA"
              emissive="#A855F7"
              emissiveIntensity={0.45}
              metalness={0.7}
              roughness={0.2}
            />
          </mesh>
        </Float>
        <LabelSprite
          text="Gemini LLM"
          position={[0, -1.12, 0]}
          accent="#C084FC"
          scale={[1.7, 0.4, 1]}
        />
      </group>

      {/* Center: Unified Decision Output */}
      <group position={[0, 0, 0]}>
        <mesh>
          <octahedronGeometry args={[0.52, 0]} />
          <meshPhysicalMaterial
            color="#35D5FF"
            emissive="#1677FF"
            emissiveIntensity={0.55}
            metalness={0.75}
            roughness={0.15}
            clearcoat={1}
          />
        </mesh>
        <LabelSprite
          text="Decision Core"
          position={[0, 0.95, 0]}
          accent="#35D5FF"
          active
          scale={[1.75, 0.4, 1]}
        />
      </group>

      {/* Right: Deterministic JS Statistical Engine */}
      <group position={[2.15, 0, 0]}>
        <Float speed={reducedMotion ? 0 : 1.5} floatIntensity={0.18}>
          <mesh ref={gearRef}>
            <torusGeometry args={[0.64, 0.13, 8, 12]} />
            <meshPhysicalMaterial
              color="#1677FF"
              emissive="#1677FF"
              emissiveIntensity={0.35}
              metalness={0.82}
              roughness={0.2}
            />
          </mesh>
          <mesh>
            <boxGeometry args={[0.5, 0.5, 0.5]} />
            <meshPhysicalMaterial
              color="#35D5FF"
              emissive="#1677FF"
              emissiveIntensity={0.45}
              metalness={0.75}
              roughness={0.2}
            />
          </mesh>
        </Float>
        <LabelSprite
          text="JS Statistics"
          position={[0, -1.12, 0]}
          accent="#35D5FF"
          scale={[1.75, 0.4, 1]}
        />
      </group>

      <Line points={[[-2.15, 0, 0], [0, 0, 0]]} color="#C084FC" lineWidth={2.2} transparent opacity={0.65} />
      <Line points={[[2.15, 0, 0], [0, 0, 0]]} color="#35D5FF" lineWidth={2.2} transparent opacity={0.65} />

      <mesh ref={pulseLeft} position={[-1, 0, 0]}>
        <sphereGeometry args={[0.09, 12, 12]} />
        <meshBasicMaterial color="#C084FC" />
      </mesh>
      <mesh ref={pulseRight} position={[1, 0, 0]}>
        <sphereGeometry args={[0.09, 12, 12]} />
        <meshBasicMaterial color="#35D5FF" />
      </mesh>
    </group>
  )
}

function IntelligenceFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center gap-4 p-4 text-xs font-semibold">
      <div className="rounded-xl border border-purple-400/40 bg-[#0B1F3A] px-3 py-2">Gemini LLM</div>
      <span className="text-[#35D5FF]">→</span>
      <div className="rounded-xl border border-[#35D5FF] bg-[#1677FF]/30 px-3 py-2">Decision Output</div>
      <span className="text-[#35D5FF]">←</span>
      <div className="rounded-xl border border-[#1677FF]/50 bg-[#0B1F3A] px-3 py-2">JS Stats</div>
    </div>
  )
}

export default function Intelligence3DScene() {
  const reducedMotion = usePrefersReducedMotion()
  return (
    <ThreeDScene cameraPosition={[0, 0, 6.4]} fov={43} minHeight={240} fallback={<IntelligenceFallback />}>
      <IntelligenceSceneContent reducedMotion={reducedMotion} />
    </ThreeDScene>
  )
}
