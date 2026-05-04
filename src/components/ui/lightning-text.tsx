"use client"

import React, { useEffect, useRef } from "react"

interface TextOptions {
  size?: number
  copy?: string
  color?: string
  delay?: number
}

interface ThunderOptions {
  lifespan?: number
  color?: string
  glow?: string
  x?: number
  y?: number
  width?: number
  direct?: number
  max?: number
}

interface SparkOptions {
  x?: number
  y?: number
  v?: { direct: number; weight: number; friction: number }
  a?: { change: number; min: number; max: number }
  g?: { direct: number; weight: number }
  width?: number
  lifespan?: number
  color?: string
}

interface Segment {
  direct: number
  length: number
  change: number
}

class TextEffect {
  size: number
  copy: string
  color: string
  delay: number
  basedelay: number
  bound: TextMetrics & { height: number }
  x: number
  y: number
  data: ImageData
  pool: HTMLCanvasElement
  index: number
  completed: boolean

  constructor(options: TextOptions = {}, canvasWidth: number, canvasHeight: number) {
    const pool = document.createElement("canvas")
    const buffer = pool.getContext("2d")!
    const dpr = typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1

    this.size = options.size || 100
    this.copy = (options.copy || "MARSE").toUpperCase() + " "
    this.color = options.color || "#cd96fe"
    this.delay = options.delay || 0
    this.basedelay = this.delay

    buffer.font = `600 ${this.size}px 'Barlow Condensed', sans-serif`
    const metrics = buffer.measureText(this.copy)
    this.bound = Object.assign(metrics, { height: this.size * 1.5 })

    // Size the offscreen canvas at native resolution
    pool.width = this.bound.width * dpr
    pool.height = this.bound.height * dpr
    buffer.scale(dpr, dpr)
    buffer.imageSmoothingEnabled = true
    buffer.imageSmoothingQuality = "high"

    // Re-set font after resizing canvas (resets context state)
    buffer.font = `600 ${this.size}px 'Barlow Condensed', sans-serif`
    const textY = this.bound.height * 0.8

    // --- 3D extrusion (subtle depth layers) ---
    const extrudeDepth = Math.max(2, Math.round(this.size * 0.035))
    for (let d = extrudeDepth; d > 0; d--) {
      const t = d / extrudeDepth
      const r = Math.round(55 + t * 35)
      const g = Math.round(20 + t * 12)
      const b = Math.round(4 + t * 6)
      buffer.fillStyle = `rgb(${r}, ${g}, ${b})`
      buffer.fillText(this.copy, d * 0.6, textY + d * 0.8)
    }

    // --- Main face: horizontal gradient matching button style (F26B2B → FF8F4C) ---
    const metalGrad = buffer.createLinearGradient(0, 0, this.bound.width, 0)
    metalGrad.addColorStop(0, "#D4571A")
    metalGrad.addColorStop(0.15, "#F26B2B")
    metalGrad.addColorStop(0.35, "#FF7A38")
    metalGrad.addColorStop(0.5, "#FF8F4C")
    metalGrad.addColorStop(0.65, "#FFAA66")
    metalGrad.addColorStop(0.8, "#FF8F4C")
    metalGrad.addColorStop(1, "#F26B2B")
    buffer.fillStyle = metalGrad
    buffer.fillText(this.copy, 0, textY)

    // --- Subtle sheen overlay (inside text only) ---
    buffer.globalCompositeOperation = "source-atop"

    // Light specular highlight from top-left
    const specGrad = buffer.createLinearGradient(
      0,
      textY - this.size,
      this.bound.width * 0.5,
      textY
    )
    specGrad.addColorStop(0, "rgba(255, 255, 240, 0.25)")
    specGrad.addColorStop(0.3, "rgba(255, 255, 255, 0.05)")
    specGrad.addColorStop(0.6, "rgba(255, 255, 255, 0)")
    specGrad.addColorStop(1, "rgba(0, 0, 0, 0.06)")
    buffer.fillStyle = specGrad
    buffer.fillRect(0, 0, this.bound.width, this.bound.height)

    buffer.globalCompositeOperation = "source-over"

    this.pool = pool
    this.data = buffer.getImageData(0, 0, this.bound.width * dpr, this.bound.height * dpr)

    this.x = canvasWidth * 0.5 - this.bound.width * 0.5
    this.y = canvasHeight * 0.5 - this.bound.height * 0.5

    this.index = 0
    this.completed = false
  }

  update(thunder: ThunderEffect[], particles: ParticlesEffect[]) {
    if (this.index >= this.bound.width) {
      this.completed = true
      return
    }

    const dpr = typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1
    const data = this.data.data
    const scaledIndex = Math.round(this.index * dpr)
    const rowWidth = this.data.width // pixels in native resolution
    for (let i = scaledIndex * 4; i < data.length; i += 4 * rowWidth) {
      const bitmap = data[i] + data[i + 1] + data[i + 2] + data[i + 3]
      if (bitmap > 255 && Math.random() > 0.98) {
        const x = this.x + this.index
        const y = this.y + i / rowWidth / 4 / dpr
        thunder.push(new ThunderEffect({ x, y }))

        if (Math.random() > 0.6) {
          particles.push(new ParticlesEffect({ x, y }))
        }
      }
    }

    if (this.delay-- < 0) {
      this.index += 4
      this.delay += this.basedelay
    }
  }

  render(ctx: CanvasRenderingContext2D) {
    // Draw only the revealed portion (0 to index) from the offscreen canvas
    if (this.index <= 0) return
    const dpr = typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1
    const sw = Math.min(this.index, this.bound.width)
    const sh = this.bound.height

    // Source coords in the hi-res pool canvas
    const srcW = sw * dpr
    const srcH = sh * dpr

    // Soft ambient shadow (distant, diffused)
    ctx.shadowColor = "rgba(0, 0, 0, 0.5)"
    ctx.shadowOffsetX = 0
    ctx.shadowOffsetY = 8
    ctx.shadowBlur = 16
    ctx.drawImage(this.pool, 0, 0, srcW, srcH, this.x, this.y, sw, sh)

    // Hard contact shadow (close, sharp — cinematic depth)
    ctx.shadowColor = "rgba(0, 0, 0, 0.9)"
    ctx.shadowOffsetX = -3
    ctx.shadowOffsetY = 4
    ctx.shadowBlur = 2
    ctx.drawImage(this.pool, 0, 0, srcW, srcH, this.x, this.y, sw, sh)

    ctx.shadowColor = "transparent"
    ctx.shadowBlur = 0
  }
}

class ThunderEffect {
  lifespan: number
  maxlife: number
  color: string
  glow: string
  x: number
  y: number
  width: number
  direct: number
  max: number
  segments: Segment[]

  constructor(options: ThunderOptions = {}) {
    this.lifespan = options.lifespan || Math.round(Math.random() * 15 + 20)
    this.maxlife = this.lifespan
    this.color = options.color || "#fefefe"
    this.glow = options.glow || "#2323fe"
    this.x = options.x || 0
    this.y = options.y || 0
    this.width = options.width || 2
    this.direct = options.direct || Math.random() * Math.PI * 2
    this.max = options.max || Math.round(Math.random() * 8 + 12)
    this.segments = [...new Array(this.max)].map(() => ({
      direct: this.direct + (Math.PI * Math.random() * 0.25 - 0.125),
      length: Math.random() * 30 + 60,
      change: Math.random() * 0.04 - 0.02,
    }))
  }

  update(index: number, array: ThunderEffect[]) {
    this.segments.forEach((s) => {
      s.direct += s.change
      if (Math.random() > 0.96) s.change *= -1
    })
    if (this.lifespan > 0) {
      this.lifespan--
    } else {
      array.splice(index, 1)
    }
  }

  render(ctx: CanvasRenderingContext2D) {
    if (this.lifespan <= 0) return

    ctx.beginPath()
    ctx.globalAlpha = this.lifespan / this.maxlife
    ctx.strokeStyle = this.color
    ctx.lineWidth = this.width
    ctx.shadowBlur = 32
    ctx.shadowColor = this.glow
    ctx.moveTo(this.x, this.y)

    let prev = { x: this.x, y: this.y }
    this.segments.forEach((s) => {
      const x = prev.x + Math.cos(s.direct) * s.length
      const y = prev.y + Math.sin(s.direct) * s.length
      prev = { x, y }
      ctx.lineTo(x, y)
    })

    ctx.stroke()
    ctx.closePath()
    ctx.shadowBlur = 0

    const strength = Math.random() * 80 + 40
    const light = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, strength)
    light.addColorStop(0, "rgba(250, 200, 50, 0.6)")
    light.addColorStop(0.1, "rgba(250, 200, 50, 0.2)")
    light.addColorStop(0.4, "rgba(250, 200, 50, 0.06)")
    light.addColorStop(0.65, "rgba(250, 200, 50, 0.01)")
    light.addColorStop(0.8, "rgba(250, 200, 50, 0)")

    ctx.beginPath()
    ctx.fillStyle = light
    ctx.arc(this.x, this.y, strength, 0, Math.PI * 2)
    ctx.fill()
    ctx.closePath()
  }
}

class SparkEffect {
  x: number
  y: number
  v: { direct: number; weight: number; friction: number }
  a: { change: number; min: number; max: number }
  g: { direct: number; weight: number }
  width: number
  lifespan: number
  maxlife: number
  color: string
  prev: { x: number; y: number }

  constructor(options: SparkOptions = {}) {
    this.x = options.x || 0
    this.y = options.y || 0
    const direct = Math.random() * Math.PI * 2
    this.v = options.v || {
      direct,
      weight: Math.random() * 20 + 6,
      friction: 0.92,
    }
    this.a = options.a || {
      change: Math.random() * 0.4 - 0.2,
      min: this.v.direct - Math.PI * 0.4,
      max: this.v.direct + Math.PI * 0.4,
    }
    this.g = options.g || {
      direct: Math.PI * 0.5 + (Math.random() * 0.4 - 0.2),
      weight: Math.random() * 0.25 + 0.25,
    }
    this.width = options.width || Math.random() * 3
    this.lifespan = options.lifespan || Math.round(Math.random() * 30 + 60)
    this.maxlife = this.lifespan
    this.color = options.color || "#feca32"
    this.prev = { x: this.x, y: this.y }
  }

  update(index: number, array: SparkEffect[]) {
    this.prev = { x: this.x, y: this.y }
    this.x += Math.cos(this.v.direct) * this.v.weight
    this.x += Math.cos(this.g.direct) * this.g.weight
    this.y += Math.sin(this.v.direct) * this.v.weight
    this.y += Math.sin(this.g.direct) * this.g.weight

    if (this.v.weight > 0.2) {
      this.v.weight *= this.v.friction
    }

    this.v.direct += this.a.change
    if (this.v.direct > this.a.max || this.v.direct < this.a.min) {
      this.a.change *= -1
    }

    if (this.lifespan > 0) {
      this.lifespan--
    } else {
      array.splice(index, 1)
    }
  }

  render(ctx: CanvasRenderingContext2D) {
    if (this.lifespan <= 0) return

    ctx.beginPath()
    ctx.globalAlpha = this.lifespan / this.maxlife
    ctx.strokeStyle = this.color
    ctx.lineWidth = this.width
    ctx.moveTo(this.x, this.y)
    ctx.lineTo(this.prev.x, this.prev.y)
    ctx.stroke()
    ctx.closePath()
  }
}

class ParticlesEffect {
  max: number
  sparks: SparkEffect[]

  constructor(options: SparkOptions = {}) {
    this.max = Math.round(Math.random() * 5 + 5)
    this.sparks = [...new Array(this.max)].map(() => new SparkEffect(options))
  }

  update() {
    this.sparks.forEach((s, i) => s.update(i, this.sparks))
  }

  render(ctx: CanvasRenderingContext2D) {
    this.sparks.forEach((s) => s.render(ctx))
  }
}

interface LightningTextProps {
  text?: string
  fontSize?: number
  color?: string
  className?: string
}

const LightningText: React.FC<LightningTextProps> = ({
  text = "MARSE",
  fontSize,
  color = "#F26B2B",
  className,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const animationRef = useRef<number>(0)
  const thunderRef = useRef<ThunderEffect[]>([])
  const particlesRef = useRef<ParticlesEffect[]>([])
  const textRef = useRef<TextEffect | null>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const dpr = window.devicePixelRatio || 1
    const parent = canvas.parentElement
    const w = parent?.clientWidth || window.innerWidth
    const h = parent?.clientHeight || window.innerHeight

    canvas.width = w * dpr
    canvas.height = h * dpr
    canvas.style.width = `${w}px`
    canvas.style.height = `${h}px`
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.imageSmoothingEnabled = true
    ctx.imageSmoothingQuality = "high"

    const maxSize = w >= 1024 ? 65 : 100
    const size = fontSize || Math.min(w / (text.length * 0.65), h * 0.4, maxSize)

    textRef.current = new TextEffect({ copy: text, size, color }, w, h)
    thunderRef.current = []
    particlesRef.current = []

    const loop = () => {
      if (!textRef.current) return

      textRef.current.update(thunderRef.current, particlesRef.current)
      thunderRef.current.forEach((l, i) => l.update(i, thunderRef.current))
      particlesRef.current.forEach((p) => p.update())

      ctx.globalCompositeOperation = "source-over"
      ctx.globalAlpha = 1
      ctx.clearRect(0, 0, w, h)

      textRef.current.render(ctx)
      thunderRef.current.forEach((l) => l.render(ctx))
      particlesRef.current.forEach((p) => p.render(ctx))

      // Stop after text scan completes and all effects fade out
      const allEffectsDone =
        textRef.current.completed &&
        thunderRef.current.length === 0 &&
        particlesRef.current.every((p) => p.sparks.length === 0)

      if (allEffectsDone) {
        ctx.globalCompositeOperation = "source-over"
        ctx.globalAlpha = 1
        ctx.clearRect(0, 0, w, h)
        textRef.current.render(ctx)
        return
      }

      animationRef.current = requestAnimationFrame(loop)
    }

    loop()

    const handleResize = () => {
      const newDpr = window.devicePixelRatio || 1
      const newW = parent?.clientWidth || window.innerWidth
      const newH = parent?.clientHeight || window.innerHeight
      canvas.width = newW * newDpr
      canvas.height = newH * newDpr
      canvas.style.width = `${newW}px`
      canvas.style.height = `${newH}px`
      ctx.setTransform(newDpr, 0, 0, newDpr, 0, 0)

      const newMaxSize = newW >= 1024 ? 65 : 100
      const newSize = fontSize || Math.min(newW / (text.length * 0.65), newH * 0.4, newMaxSize)
      const wasCompleted = textRef.current?.completed
      textRef.current = new TextEffect({ copy: text, size: newSize, color }, newW, newH)

      if (wasCompleted) {
        // If animation had finished, just render the full text at new position
        textRef.current.index = textRef.current.bound.width
        textRef.current.completed = true
        thunderRef.current = []
        particlesRef.current = []
        ctx.globalCompositeOperation = "source-over"
        ctx.globalAlpha = 1
        ctx.clearRect(0, 0, newW, newH)
        textRef.current.render(ctx)
      } else {
        thunderRef.current = []
        particlesRef.current = []
      }
    }

    window.addEventListener("resize", handleResize)

    return () => {
      cancelAnimationFrame(animationRef.current)
      window.removeEventListener("resize", handleResize)
    }
  }, [text, fontSize, color])

  return (
    <div className={className}>
      <canvas ref={canvasRef} className="block w-full h-full" />
    </div>
  )
}

export default LightningText
