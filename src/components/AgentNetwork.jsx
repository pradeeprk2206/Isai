import React, { useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float, Line } from '@react-three/drei'
import * as THREE from 'three'
import ThreeDScene, { usePrefersReducedMotion } from './ThreeDScene'
import LabelSprite from './scenes/LabelSprite'
import { SIX_AGENTS } from '../data/presentationData'

const SPECIALIST_POSITIONS = [
  [0, 2.35, 0.2],      // Inventory
  [2.35, 0.8, -0.25],  // Procurement
  [1.6, -1.9, 0.2],    // Transport
  [-1.6, -1.9, 0.2],   // Finance
  [-2.35, 0.8, -0.25], // Operations
]

function DataPulse({ start, end, color, speed = 0.6, offset = 0, reducedMotion }) {
  const ref = useRef()
  const startVec = useMemo(() => new THREE.Vector3(...start), [start])
  const endVec = useMemo(() => new THREE.Vector3(...end), [end])

  useFrame(({ clock }) => {
    if (!ref.current) return
    const t = reducedMotion ? 0.5 : (clock.getElapsedTime() * speed + offset) % 1
    ref.current.position.lerpVectors(startVec, endVec, t)
  })

  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.085, 14, 14]} />
      <meshBasicMaterial color={color} />
    </mesh>
  )
}

function AgentNetworkSceneContent({
  selectedAgentId,
  hoveredAgentId,
  onSelectAgent,
  onHoverAgent,
  reducedMotion,
}) {
  const groupRef = useRef()
  const coreRingRef = useRef()

  const orchestrator = SIX_AGENTS[0]
  const specialists = SIX_AGENTS.slice(1)
  const activeId = hoveredAgentId || selectedAgentId

  useFrame(({ clock, pointer }) => {
    if (reducedMotion) return
    const t = clock.getElapsedTime()
    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        pointer.x * 0.2 + Math.sin(t * 0.35) * 0.08,
        0.05
      )
      groupRef.current.rotation.x = THREE.MathUtils.lerp(
        groupRef.current.rotation.x,
        -pointer.y * 0.12,
        0.05
      )
    }
    if (coreRingRef.current) {
      coreRingRef.current.rotation.z = t * 0.45
      coreRingRef.current.rotation.x = Math.sin(t * 0.5) * 0.28
    }
  })

  return (
    <group ref={groupRef}>
      {/* Central Orchestrator Hub */}
      <group
        position={[0, 0, 0]}
        onClick={(e) => {
          e.stopPropagation()
          onSelectAgent?.(orchestrator.id)
        }}
        onPointerOver={(e) => {
          e.stopPropagation()
          onHoverAgent?.(orchestrator.id)
        }}
        onPointerOut={() => onHoverAgent?.(null)}
      >
        <Float speed={reducedMotion ? 0 : 1.5} floatIntensity={0.18}>
          <mesh>
            <icosahedronGeometry args={[0.72, 1]} />
            <meshPhysicalMaterial
              color="#0D2F66"
              emissive="#1677FF"
              emissiveIntensity={activeId === orchestrator.id ? 0.65 : 0.35}
              metalness={0.82}
              roughness={0.18}
              clearcoat={1}
            />
          </mesh>
          <mesh>
            <icosahedronGeometry args={[0.88, 1]} />
            <meshBasicMaterial color="#35D5FF" wireframe transparent opacity={0.45} />
          </mesh>
        </Float>
        <mesh ref={coreRingRef}>
          <torusGeometry args={[1.08, 0.03, 16, 72]} />
          <meshStandardMaterial color="#35D5FF" emissive="#35D5FF" emissiveIntensity={0.6} />
        </mesh>
        <LabelSprite
          text="Orchestrator"
          position={[0, -1.08, 0.2]}
          accent="#35D5FF"
          active={activeId === orchestrator.id}
          scale={[1.9, 0.44, 1]}
        />
      </group>

      {/* Five Specialist Agent Nodes */}
      {specialists.map((agent, idx) => {
        const pos = SPECIALIST_POSITIONS[idx]
        const isActive = activeId === agent.id
        const scale = isActive ? 1.24 : 1

        return (
          <group key={agent.id}>
            <Line
              points={[[0, 0, 0], pos]}
              color={isActive ? '#35D5FF' : agent.color}
              lineWidth={isActive ? 2.8 : 1.6}
              transparent
              opacity={isActive ? 0.95 : 0.5}
            />

            <DataPulse
              start={[0, 0, 0]}
              end={pos}
              color={agent.color}
              speed={0.5 + idx * 0.06}
              offset={idx * 0.2}
              reducedMotion={reducedMotion}
            />

            <group
              position={pos}
              scale={scale}
              onClick={(e) => {
                e.stopPropagation()
                onSelectAgent?.(agent.id)
              }}
              onPointerOver={(e) => {
                e.stopPropagation()
                onHoverAgent?.(agent.id)
              }}
              onPointerOut={() => onHoverAgent?.(null)}
            >
              <mesh>
                <dodecahedronGeometry args={[0.42, 0]} />
                <meshPhysicalMaterial
                  color={agent.color}
                  emissive={agent.color}
                  emissiveIntensity={isActive ? 0.55 : 0.28}
                  metalness={0.72}
                  roughness={0.22}
                  clearcoat={0.8}
                />
              </mesh>
              <mesh rotation={[Math.PI / 2, 0, 0]}>
                <torusGeometry args={[0.58, 0.02, 12, 48]} />
                <meshBasicMaterial color={agent.color} transparent opacity={isActive ? 0.95 : 0.45} />
              </mesh>
              <LabelSprite
                text={agent.shortName}
                position={[0, -0.7, 0.15]}
                accent={agent.color}
                active={isActive}
                scale={[1.65, 0.4, 1]}
              />
            </group>
          </group>
        )
      })}
    </group>
  )
}

function AgentNetworkFallback({ selectedAgentId, onSelectAgent }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 rounded-2xl border border-[#35D5FF]/25 bg-[#0B1F3A]/70 p-4">
      <button
        type="button"
        onClick={() => onSelectAgent?.('orchestrator')}
        className={`rounded-full border px-4 py-2 text-xs font-bold ${
          selectedAgentId === 'orchestrator'
            ? 'border-[#35D5FF] bg-[#1677FF] text-white'
            : 'border-[#35D5FF]/50 bg-[#07172F] text-[#35D5FF]'
        }`}
      >
        Orchestrator Agent (Hub)
      </button>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
        {SIX_AGENTS.slice(1).map((agent) => (
          <button
            key={agent.id}
            type="button"
            onClick={() => onSelectAgent?.(agent.id)}
            className={`rounded-lg border px-3 py-1.5 text-xs font-medium ${
              selectedAgentId === agent.id
                ? 'border-[#35D5FF] bg-[#1677FF]/30 text-white'
                : 'border-white/15 bg-[#07172F]/80 text-[#EEF5FF]'
            }`}
          >
            {agent.shortName}
          </button>
        ))}
      </div>
    </div>
  )
}

export default function AgentNetwork({
  selectedAgentId,
  hoveredAgentId,
  onSelectAgent,
  onHoverAgent,
}) {
  const reducedMotion = usePrefersReducedMotion()

  return (
    <ThreeDScene
      cameraPosition={[0, 0.1, 7.6]}
      fov={44}
      minHeight={270}
      fallback={
        <AgentNetworkFallback
          selectedAgentId={selectedAgentId}
          onSelectAgent={onSelectAgent}
        />
      }
    >
      <AgentNetworkSceneContent
        selectedAgentId={selectedAgentId}
        hoveredAgentId={hoveredAgentId}
        onSelectAgent={onSelectAgent}
        onHoverAgent={onHoverAgent}
        reducedMotion={reducedMotion}
      />
    </ThreeDScene>
  )
}
