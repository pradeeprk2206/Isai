import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float, Line } from '@react-three/drei'
import * as THREE from 'three'
import ThreeDScene, { usePrefersReducedMotion } from '../ThreeDScene'
import LabelSprite from './LabelSprite'

const CLOUD_NODES = [
  { label: 'ERP / SAP API', pos: [0, 1.95, 0], color: '#35D5FF' },
  { label: 'Multi-Warehouse', pos: [1.7, 0.6, 0.2], color: '#1677FF' },
  { label: 'Live Suppliers', pos: [1.3, -1.55, -0.2], color: '#22C55E' },
  { label: 'Logistics APIs', pos: [-1.3, -1.55, -0.2], color: '#F59E0B' },
  { label: 'Alerts & Auth', pos: [-1.7, 0.6, 0.2], color: '#A855F7' },
]

function CloudSceneContent({ reducedMotion }) {
  const groupRef = useRef()

  useFrame(({ clock, pointer }) => {
    if (reducedMotion || !groupRef.current) return
    const t = clock.getElapsedTime()
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      pointer.x * 0.25 + t * 0.1,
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
      <Float speed={reducedMotion ? 0 : 1.4} floatIntensity={0.18}>
        <mesh>
          <icosahedronGeometry args={[0.78, 1]} />
          <meshBasicMaterial color="#35D5FF" wireframe transparent opacity={0.5} />
        </mesh>
        <mesh>
          <sphereGeometry args={[0.48, 24, 24]} />
          <meshPhysicalMaterial
            color="#1677FF"
            emissive="#35D5FF"
            emissiveIntensity={0.45}
            metalness={0.75}
            roughness={0.18}
            clearcoat={1}
          />
        </mesh>
      </Float>

      <LabelSprite
        text="AgentOps Cloud"
        position={[0, -0.95, 0.2]}
        accent="#35D5FF"
        active
        scale={[1.85, 0.42, 1]}
      />

      {CLOUD_NODES.map((node) => (
        <group key={node.label}>
          <Line points={[[0, 0, 0], node.pos]} color={node.color} lineWidth={1.8} transparent opacity={0.6} />
          <mesh position={node.pos}>
            <boxGeometry args={[0.46, 0.46, 0.46]} />
            <meshPhysicalMaterial
              color={node.color}
              emissive={node.color}
              emissiveIntensity={0.35}
              metalness={0.7}
              roughness={0.22}
              clearcoat={0.8}
            />
          </mesh>
          <LabelSprite
            text={node.label}
            position={[node.pos[0], node.pos[1] - 0.56, node.pos[2]]}
            accent={node.color}
            scale={[1.7, 0.38, 1]}
          />
        </group>
      ))}
    </group>
  )
}

function CloudFallback() {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-4">
      <div className="rounded-full border border-[#35D5FF] bg-[#1677FF]/25 px-4 py-1.5 text-xs font-bold text-[#35D5FF]">
        AgentOps Cloud Core
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        {CLOUD_NODES.map((n) => (
          <span key={n.label} className="rounded border border-white/15 bg-[#0B1F3A] px-2.5 py-1 text-[11px] text-[#EEF5FF]">
            {n.label}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function CloudNetwork3DScene() {
  const reducedMotion = usePrefersReducedMotion()
  return (
    <ThreeDScene cameraPosition={[0, 0, 7.5]} fov={44} minHeight={240} fallback={<CloudFallback />}>
      <CloudSceneContent reducedMotion={reducedMotion} />
    </ThreeDScene>
  )
}
