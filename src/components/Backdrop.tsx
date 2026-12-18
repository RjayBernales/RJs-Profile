import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'

// A slow field of flowing light behind the page, drawn at a capped frame rate.
export default function Backdrop() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const reduced = useReducedMotion()
  useEffect(() => {
    const el = canvas.current!
    const ctx = el.getContext('2d')
    if (!ctx) return
    const midnight = document.documentElement.dataset.palette === 'midnight'
    let frame = 0,
      last = -100,
      width = 0,
      height = 0
    const draw = (now: number) => {
      if (!reduced) frame = requestAnimationFrame(draw)
      if (now - last < 33) return
      last = now
      const t = reduced ? 0 : now / 1000
      ctx.clearRect(0, 0, width, height)
      const gradient = ctx.createLinearGradient(0, 0, width, 0)
      gradient.addColorStop(0, midnight ? '#4386ac' : '#7762f6')
      gradient.addColorStop(0.26, midnight ? '#60b3cf' : '#8fb5ff')
      gradient.addColorStop(0.52, midnight ? '#46c3bd' : '#bc83ff')
      gradient.addColorStop(0.75, midnight ? '#64bfbe' : '#ff7c56')
      gradient.addColorStop(1, midnight ? '#ffd09b' : '#ffcb70')
      ctx.strokeStyle = gradient
      for (let i = 0; i < 26; i++) {
        const k = i / 25
        const y = height * (0.51 + 0.13 * k)
        ctx.beginPath()
        ctx.moveTo(-10, y + height * (0.1 * Math.sin(t * 0.32 + k * 2)))
        ctx.bezierCurveTo(
          width * 0.26,
          height * (1.12 - k * 0.28 + Math.sin(t * 0.29) * 0.13),
          width * 0.62,
          height * (0.03 + 0.55 * k + 0.13 * Math.sin(t * 0.36 + k)),
          width + 8,
          height * (0.28 + 0.24 * Math.cos(t * 0.34 + k)),
        )
        ctx.lineWidth = i % 8 === 0 ? 1.25 : 0.75
        ctx.globalAlpha =
          0.065 + 0.105 * (0.5 + 0.5 * Math.sin(i * 0.8 + t * 0.6))
        ctx.stroke()
      }
      for (let i = 1; i <= 83; i++) {
        const x =
          (((i * 137.55) % 100) / 100) * width + Math.sin(i + t * 0.25) * 18
        const y =
          height * (1 - ((i * 0.618 + t * (0.008 + (i % 6) * 0.002)) % 1))
        ctx.globalAlpha = (0.5 + 0.45 * Math.sin(i + t * 0.9)) * 0.65
        ctx.fillStyle = gradient
        ctx.beginPath()
        ctx.arc(x, y, 0.6 + (i % 4) * 0.38, 0, Math.PI * 2)
        ctx.fill()
      }
    }
    const resize = () => {
      const ratio = Math.min(devicePixelRatio, 1.6)
      width = el.clientWidth
      height = el.clientHeight
      el.width = width * ratio
      el.height = height * ratio
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
      cancelAnimationFrame(frame)
      last = -100
      draw(performance.now())
    }
    resize()
    window.addEventListener('resize', resize)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
    }
  }, [reduced])
  return (
    <div className="backdrop" aria-hidden="true">
      <canvas ref={canvas} />
    </div>
  )
}
