import React, { useEffect, useMemo } from 'react'
import * as THREE from 'three'

export default function LabelSprite({
  text,
  position = [0, 0, 0],
  accent = '#35D5FF',
  active = false,
  scale = [1.85, 0.44, 1],
}) {
  const texture = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 512
    canvas.height = 128
    const ctx = canvas.getContext('2d')

    ctx.clearRect(0, 0, canvas.width, canvas.height)

    // Pill background
    const x = 16
    const y = 16
    const w = canvas.width - 32
    const h = canvas.height - 32
    const r = 46

    ctx.beginPath()
    ctx.moveTo(x + r, y)
    ctx.arcTo(x + w, y, x + w, y + h, r)
    ctx.arcTo(x + w, y + h, x, y + h, r)
    ctx.arcTo(x, y + h, x, y, r)
    ctx.arcTo(x, y, x + w, y, r)
    ctx.closePath()

    ctx.fillStyle = active ? 'rgba(22, 119, 255, 0.94)' : 'rgba(7, 23, 47, 0.92)'
    ctx.fill()

    ctx.lineWidth = active ? 5 : 3
    ctx.strokeStyle = active ? '#FFFFFF' : accent
    ctx.stroke()

    // Text
    ctx.font = 'bold 40px Inter, system-ui, sans-serif'
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    ctx.fillStyle = '#FFFFFF'
    ctx.fillText(text, canvas.width / 2, canvas.height / 2 + 2)

    const tex = new THREE.CanvasTexture(canvas)
    tex.needsUpdate = true
    tex.minFilter = THREE.LinearFilter
    return tex
  }, [text, accent, active])

  useEffect(() => {
    return () => texture.dispose()
  }, [texture])

  return (
    <sprite position={position} scale={scale}>
      <spriteMaterial map={texture} transparent depthTest={false} />
    </sprite>
  )
}
