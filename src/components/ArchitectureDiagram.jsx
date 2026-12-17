import React, { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Line } from '@react-three/drei'
import * as THREE from 'three'
import ThreeDScene, { usePrefersReducedMotion } from './ThreeDScene'
import LabelSprite from './scenes/LabelSprite'
import { ARCHITECTURE_LAYERS } from '../data/presentationData'

function LayerStream({ x, z, color, speed, offset, reducedMotion }) {
  const ref = useRef()
  useFrame(({ clock }) => {
    if (!ref.current) return
    const t = reducedMotion ? 0.5 : (clock.getElapsedTime() * speed + offset) % 1
    const y = THREE.MathUtils.lerp(2.1, -2.1, t)
    ref.current.position.set(x, y, z)
  })
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[0.075, 12, 12]} />
      <meshBasicMaterial color={color} />
    </mesh>
  )
}

function Architecture3DContent({ activeLayerId, onHoverLayer, onSelectLayer, reducedMotion }) {
  const stackRef = useRef()

  useFrame(({ clock, pointer }) => {
    if (reducedMotion || !stackRef.current) return
    const t = clock.getElapsedTime()
    stackRef.current.rotation.y = THREE.MathUtils.lerp(
      stackRef.current.rotation.y,
      -0.32 + pointer.x * 0.18 + Math.sin(t * 0.4) * 0.05,
      0.05
    )
    stackRef.current.rotation.x = THREE.MathUtils.lerp(
      stackRef.current.rotation.x,
      0.26 - pointer.y * 0.08,
      0.05
    )
  })

  return (
    <group ref={stackRef} rotation={[0.26, -0.32, 0]} position={[-0.45, 0, 0]}>
      {ARCHITECTURE_LAYERS.map((layer, idx) => {
        const y = 2.0 - idx * 1.0
        const isActive = activeLayerId === layer.id
        return (
          <group
            key={layer.id}
            position={[0, y, 0]}
            onPointerOver={(e) => {
              e.stopPropagation()
              onHoverLayer?.(layer.id)
            }}
            onClick={(e) => {
              e.stopPropagation()
              onSelectLayer?.(layer.id)
            }}
          >
            <mesh scale={isActive ? [1.07, 1.18, 1.07] : [1, 1, 1]}>
              <boxGeometry args={[3.1, 0.24, 1.9]} />
              <meshPhysicalMaterial
                color={layer.color}
                emissive={layer.color}
                emissiveIntensity={isActive ? 0.45 : 0.16}
                transparent
                opacity={isActive ? 0.88 : 0.45}
                metalness={0.55}
                roughness={0.2}
                clearcoat={0.8}
              />
            </mesh>
            <LabelSprite
              text={layer.name.replace(' Layer', '')}
              position={[2.45, 0.06, 0]}
              accent={layer.color}
              active={isActive}
              scale={[1.85, 0.42, 1]}
            />
          </group>
        )
      })}

      <Line points={[[-0.85, 2.1, 0.4], [-0.85, -2.1, 0.4]]} color="#35D5FF" transparent opacity={0.45} />
      <Line points={[[0.85, 2.1, -0.4], [0.85, -2.1, -0.4]]} color="#1677FF" transparent opacity={0.45} />

      <LayerStream x={-0.85} z={0.4} color="#35D5FF" speed={0.45} offset={0} reducedMotion={reducedMotion} />
      <LayerStream x={0.85} z={-0.4} color="#22C55E" speed={0.45} offset={0.45} reducedMotion={reducedMotion} />
      <LayerStream x={0} z={0} color="#A855F7" speed={0.38} offset={0.75} reducedMotion={reducedMotion} />
    </group>
  )
}

function ArchitectureFallback({ activeLayerId, onHoverLayer }) {
  return (
    <div className="flex h-full w-full flex-col justify-center gap-2 p-4">
      {ARCHITECTURE_LAYERS.map((layer) => (
        <button
          key={layer.id}
          type="button"
          onMouseEnter={() => onHoverLayer?.(layer.id)}
          onClick={() => onHoverLayer?.(layer.id)}
          className={`flex items-center justify-between rounded-lg border px-3 py-2 text-xs font-semibold ${
            activeLayerId === layer.id
              ? 'border-[#35D5FF] bg-[#1677FF]/25 text-white'
              : 'border-white/15 bg-[#0B1F3A]/70 text-[#EEF5FF]'
          }`}
        >
          <span>{layer.name}</span>
          <span className="text-[11px] text-[#8DA4C3]">{layer.level}</span>
        </button>
      ))}
    </div>
  )
}

export default function ArchitectureDiagram({ activeLayerId, onHoverLayer, onSelectLayer }) {
  const reducedMotion = usePrefersReducedMotion()

  return (
    <ThreeDScene
      cameraPosition={[0.4, 0.3, 7.6]}
      fov={43}
      minHeight={250}
      fallback={
        <ArchitectureFallback
          activeLayerId={activeLayerId}
          onHoverLayer={onHoverLayer}
        />
      }
    >
      <Architecture3DContent
        activeLayerId={activeLayerId}
        onHoverLayer={onHoverLayer}
        onSelectLayer={onSelectLayer}
        reducedMotion={reducedMotion}
      />
    </ThreeDScene>
  )
}
