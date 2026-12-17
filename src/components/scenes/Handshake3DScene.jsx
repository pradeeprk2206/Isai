import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'
import ThreeDScene, { usePrefersReducedMotion } from '../ThreeDScene'
import LabelSprite from './LabelSprite'

function HandshakeSceneContent({ reducedMotion }) {
  const groupRef = useRef()
  const nexusRef = useRef()
  const ring1Ref = useRef()
  const ring2Ref = useRef()

  useFrame(({ clock, pointer }) => {
    if (reducedMotion) return
    const t = clock.getElapsedTime()
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        pointer.x * 0.28 + Math.sin(t * 0.5) * 0.16,
        0.05
      )
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -pointer.y * 0.14,
        0.05
      )
    }
    if (nexusRef.current) {
      const s = 1 + Math.sin(t * 2.2) * 0.08
      nexusRef.current.scale.set(s, s, s)
      nexusRef.current.rotation.y = t * 0.65
    }
    if (ring1Ref.current) ring1Ref.current.rotation.z = -t * 0.45
    if (ring2Ref.current) ring2Ref.current.rotation.x = t * 0.35
  })

  const fingerOffsets = [-0.22, -0.075, 0.075, 0.22]

  return (
    <group ref={groupRef}>
      <Float speed={reducedMotion ? 0 : 1.4} floatIntensity={0.16}>
        {/* Left: Human Arm & Hand */}
        <group position={[-1.45, -0.1, 0]} rotation={[0, 0, 0.2]}>
          <mesh position={[-0.78, 0, 0]}>
            <boxGeometry args={[1.35, 0.42, 0.42]} />
            <meshPhysicalMaterial color="#DCEBFF" roughness={0.3} metalness={0.25} clearcoat={0.6} />
          </mesh>
          <mesh position={[0.1, 0, 0]}>
            <boxGeometry args={[0.62, 0.52, 0.46]} />
            <meshPhysicalMaterial color="#FFFFFF" roughness={0.25} metalness={0.25} clearcoat={0.7} />
          </mesh>
          {fingerOffsets.map((y, idx) => (
            <mesh key={idx} position={[0.62, y, 0.05]}>
              <boxGeometry args={[0.48, 0.1, 0.2]} />
              <meshStandardMaterial color="#EEF5FF" roughness={0.28} metalness={0.25} />
            </mesh>
          ))}
        </group>

        {/* Right: Robotic AI Arm & Hand */}
        <group position={[1.45, 0.1, 0]} rotation={[0, 0, -0.2]}>
          <mesh position={[0.78, 0, 0]}>
            <boxGeometry args={[1.35, 0.42, 0.42]} />
            <meshPhysicalMaterial
              color="#0D2854"
              emissive="#1677FF"
              emissiveIntensity={0.35}
              metalness={0.88}
              roughness={0.18}
              clearcoat={1}
            />
          </mesh>
          <mesh position={[-0.1, 0, 0]}>
            <boxGeometry args={[0.62, 0.52, 0.46]} />
            <meshPhysicalMaterial
              color="#1677FF"
              emissive="#35D5FF"
              emissiveIntensity={0.45}
              metalness={0.85}
              roughness={0.18}
            />
          </mesh>
          {fingerOffsets.map((y, idx) => (
            <mesh key={idx} position={[-0.62, y, -0.05]}>
              <boxGeometry args={[0.48, 0.1, 0.2]} />
              <meshStandardMaterial
                color="#35D5FF"
                emissive="#35D5FF"
                emissiveIntensity={0.55}
                metalness={0.8}
                roughness={0.18}
              />
            </mesh>
          ))}
        </group>

        {/* Central Illuminated Collaboration Nexus */}
        <mesh ref={nexusRef} position={[0, 0, 0]}>
          <icosahedronGeometry args={[0.46, 1]} />
          <meshPhysicalMaterial
            color="#35D5FF"
            emissive="#35D5FF"
            emissiveIntensity={0.7}
            metalness={0.4}
            roughness={0.15}
            clearcoat={1}
          />
        </mesh>

        <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0.2, 0]}>
          <torusGeometry args={[1.3, 0.025, 16, 72]} />
          <meshStandardMaterial color="#35D5FF" emissive="#35D5FF" emissiveIntensity={0.5} />
        </mesh>
        <mesh ref={ring2Ref} rotation={[-Math.PI / 4, -0.3, 0]}>
          <torusGeometry args={[1.65, 0.018, 14, 72]} />
          <meshBasicMaterial color="#1677FF" transparent opacity={0.5} />
        </mesh>
      </Float>

      <LabelSprite
        text="Human Governance"
        position={[-1.6, -1.15, 0.2]}
        accent="#FFFFFF"
        scale={[1.85, 0.4, 1]}
      />
      <LabelSprite
        text="AI Execution"
        position={[1.6, -1.15, 0.2]}
        accent="#35D5FF"
        active
        scale={[1.65, 0.4, 1]}
      />
    </group>
  )
}

function HandshakeFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="flex items-center gap-3 rounded-2xl border border-[#35D5FF]/40 bg-[#0B1F3A]/80 px-6 py-4 text-sm font-semibold text-[#EEF5FF]">
        <span>Human Governance</span>
        <span className="h-3 w-3 rounded-full bg-[#35D5FF] shadow-[0_0_12px_#35D5FF]" />
        <span>AI Execution</span>
      </div>
    </div>
  )
}

export default function Handshake3DScene() {
  const reducedMotion = usePrefersReducedMotion()
  return (
    <ThreeDScene cameraPosition={[0, 0, 6.2]} fov={43} minHeight={280} fallback={<HandshakeFallback />}>
      <HandshakeSceneContent reducedMotion={reducedMotion} />
    </ThreeDScene>
  )
}
