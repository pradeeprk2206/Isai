import React, { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float, Line } from '@react-three/drei'
import * as THREE from 'three'
import ThreeDScene, { usePrefersReducedMotion } from '../ThreeDScene'
import LabelSprite from './LabelSprite'

function CoreSceneContent({ reducedMotion }) {
  const rootRef = useRef()
  const outerCageRef = useRef()
  const ring1Ref = useRef()
  const ring2Ref = useRef()
  const ring3Ref = useRef()
  const particlesRef = useRef()

  const satellites = useMemo(
    () => [
      { pos: [2.25, 1.05, 0.45], color: '#1677FF', label: 'Inventory' },
      { pos: [-2.25, 0.95, -0.45], color: '#22C55E', label: 'Procurement' },
      { pos: [1.95, -1.45, -0.55], color: '#F59E0B', label: 'Transport' },
      { pos: [-1.95, -1.35, 0.6], color: '#A855F7', label: 'Finance' },
      { pos: [0.05, 2.25, -0.5], color: '#EC4899', label: 'Operations' },
    ],
    []
  )

  const particlePositions = useMemo(() => {
    const count = 140
    const arr = new Float32Array(count * 3)
    for (let i = 0; i < count; i++) {
      const r = 2.1 + (i % 9) * 0.22
      const theta = (i / count) * Math.PI * 2 * 3
      const phi = Math.acos(2 * ((i * 0.6180339887) % 1) - 1)
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta)
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta)
      arr[i * 3 + 2] = r * Math.cos(phi)
    }
    return arr
  }, [])

  useFrame(({ clock, pointer }) => {
    if (reducedMotion) return
    const t = clock.getElapsedTime()
    if (rootRef.current) {
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        pointer.x * 0.3 + t * 0.14,
        0.04
      )
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        -pointer.y * 0.18,
        0.04
      )
    }
    if (outerCageRef.current) {
      outerCageRef.current.rotation.y = -t * 0.24
      outerCageRef.current.rotation.x = Math.sin(t * 0.35) * 0.2
    }
    if (ring1Ref.current) ring1Ref.current.rotation.z = t * 0.45
    if (ring2Ref.current) ring2Ref.current.rotation.y = -t * 0.38
    if (ring3Ref.current) ring3Ref.current.rotation.x = t * 0.3
    if (particlesRef.current) particlesRef.current.rotation.y = t * 0.06
  })

  return (
    <>
      <group ref={rootRef}>
        <Float speed={reducedMotion ? 0 : 1.6} rotationIntensity={0.15} floatIntensity={0.28}>
          {/* Sculpted Metallic Dark-Chrome Core */}
          <mesh>
            <icosahedronGeometry args={[0.88, 1]} />
            <meshPhysicalMaterial
              color="#0D2854"
              emissive="#1677FF"
              emissiveIntensity={0.35}
              metalness={0.85}
              roughness={0.18}
              clearcoat={1}
              clearcoatRoughness={0.12}
            />
          </mesh>

          {/* Inner Glowing Quantum Core */}
          <mesh>
            <octahedronGeometry args={[0.52, 0]} />
            <meshStandardMaterial
              color="#35D5FF"
              emissive="#35D5FF"
              emissiveIntensity={0.7}
              metalness={0.4}
              roughness={0.2}
            />
          </mesh>

          {/* Wireframe Geodesic Cage */}
          <mesh ref={outerCageRef}>
            <icosahedronGeometry args={[1.3, 1]} />
            <meshBasicMaterial color="#35D5FF" wireframe transparent opacity={0.42} />
          </mesh>
        </Float>

        {/* Three Precision Gyroscope Rings */}
        <mesh ref={ring1Ref} rotation={[1.05, 0.32, 0]}>
          <torusGeometry args={[1.68, 0.028, 16, 96]} />
          <meshStandardMaterial color="#35D5FF" emissive="#35D5FF" emissiveIntensity={0.5} metalness={0.8} roughness={0.2} />
        </mesh>
        <mesh ref={ring2Ref} rotation={[-0.85, 0.58, 0]}>
          <torusGeometry args={[1.98, 0.022, 16, 96]} />
          <meshStandardMaterial color="#1677FF" emissive="#1677FF" emissiveIntensity={0.5} metalness={0.8} roughness={0.2} />
        </mesh>
        <mesh ref={ring3Ref} rotation={[0.25, -0.7, 0.9]}>
          <torusGeometry args={[2.25, 0.015, 12, 96]} />
          <meshBasicMaterial color="#60A5FA" transparent opacity={0.38} />
        </mesh>

        {/* Satellite Agent Nodes */}
        {satellites.map((sat) => (
          <group key={sat.label}>
            <Line
              points={[[0, 0, 0], sat.pos]}
              color={sat.color}
              lineWidth={1.6}
              transparent
              opacity={0.52}
            />
            <mesh position={sat.pos}>
              <dodecahedronGeometry args={[0.24, 0]} />
              <meshPhysicalMaterial
                color={sat.color}
                emissive={sat.color}
                emissiveIntensity={0.35}
                metalness={0.75}
                roughness={0.2}
              />
            </mesh>
            <LabelSprite
              text={sat.label}
              position={[sat.pos[0], sat.pos[1] - 0.42, sat.pos[2]]}
              accent={sat.color}
              scale={[1.45, 0.36, 1]}
            />
          </group>
        ))}

        {/* Ambient Star/Data Particles */}
        <points ref={particlesRef}>
          <bufferGeometry>
            <bufferAttribute
              attach="attributes-position"
              count={particlePositions.length / 3}
              array={particlePositions}
              itemSize={3}
            />
          </bufferGeometry>
          <pointsMaterial size={0.048} color="#7CE4FF" transparent opacity={0.75} />
        </points>
      </group>
    </>
  )
}

function CoreFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="relative flex h-56 w-56 items-center justify-center rounded-full border border-[#35D5FF]/50 bg-[#1677FF]/15 shadow-[0_0_70px_rgba(53,213,255,0.35)]">
        <div className="h-32 w-32 rounded-full border-2 border-[#35D5FF] bg-gradient-to-br from-[#1677FF] to-[#0B1F3A]" />
      </div>
    </div>
  )
}

export default function Core3DScene() {
  const reducedMotion = usePrefersReducedMotion()
  return (
    <ThreeDScene cameraPosition={[0, 0.2, 6.5]} fov={43} minHeight={230} fallback={<CoreFallback />}>
      <CoreSceneContent reducedMotion={reducedMotion} />
    </ThreeDScene>
  )
}
