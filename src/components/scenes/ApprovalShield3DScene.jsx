import React, { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import * as THREE from 'three'
import ThreeDScene, { usePrefersReducedMotion } from '../ThreeDScene'
import LabelSprite from './LabelSprite'

function ShieldSceneContent({ reducedMotion }) {
  const groupRef = useRef()
  const ring1Ref = useRef()
  const ring2Ref = useRef()

  const shieldShape = useMemo(() => {
    const s = new THREE.Shape()
    s.moveTo(0, 1.15)
    s.lineTo(0.92, 0.76)
    s.quadraticCurveTo(0.98, -0.32, 0, -1.2)
    s.quadraticCurveTo(-0.98, -0.32, -0.92, 0.76)
    s.closePath()
    return s
  }, [])

  useFrame(({ clock, pointer }) => {
    if (reducedMotion) return
    const t = clock.getElapsedTime()
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        pointer.x * 0.35 + Math.sin(t * 0.65) * 0.22,
        0.05
      )
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -pointer.y * 0.16,
        0.05
      )
    }
    if (ring1Ref.current) ring1Ref.current.rotation.z = t * 0.45
    if (ring2Ref.current) ring2Ref.current.rotation.y = -t * 0.35
  })

  return (
    <group ref={groupRef}>
      <Float speed={reducedMotion ? 0 : 1.6} floatIntensity={0.18}>
        <mesh position={[0, 0, -0.1]}>
          <extrudeGeometry
            args={[
              shieldShape,
              { depth: 0.22, bevelEnabled: true, bevelThickness: 0.06, bevelSize: 0.06 },
            ]}
          />
          <meshPhysicalMaterial
            color="#0F3570"
            emissive="#1677FF"
            emissiveIntensity={0.32}
            metalness={0.85}
            roughness={0.18}
            clearcoat={1}
          />
        </mesh>

        {/* Glowing Check Gem */}
        <mesh position={[0, 0.04, 0.24]}>
          <octahedronGeometry args={[0.32, 0]} />
          <meshPhysicalMaterial
            color="#35D5FF"
            emissive="#35D5FF"
            emissiveIntensity={0.65}
            metalness={0.5}
            roughness={0.15}
          />
        </mesh>
      </Float>

      <mesh ref={ring1Ref} rotation={[0.55, 0, 0]}>
        <torusGeometry args={[1.55, 0.025, 16, 72]} />
        <meshStandardMaterial color="#35D5FF" emissive="#35D5FF" emissiveIntensity={0.55} />
      </mesh>
      <mesh ref={ring2Ref} rotation={[-0.65, 0.4, 0]}>
        <torusGeometry args={[1.78, 0.018, 16, 72]} />
        <meshBasicMaterial color="#1677FF" transparent opacity={0.55} />
      </mesh>

      <LabelSprite
        text="Amount + Risk Guard"
        position={[0, -1.5, 0.2]}
        accent="#35D5FF"
        scale={[2.1, 0.42, 1]}
      />
    </group>
  )
}

function ShieldFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <div className="flex h-28 w-24 items-center justify-center rounded-b-full rounded-t-xl border-2 border-[#35D5FF] bg-[#1677FF]/25 text-xs font-bold text-[#35D5FF]">
        HITL Guard
      </div>
    </div>
  )
}

export default function ApprovalShield3DScene() {
  const reducedMotion = usePrefersReducedMotion()
  return (
    <ThreeDScene cameraPosition={[0, -0.1, 5.4]} fov={42} minHeight={155} fallback={<ShieldFallback />}>
      <ShieldSceneContent reducedMotion={reducedMotion} />
    </ThreeDScene>
  )
}
