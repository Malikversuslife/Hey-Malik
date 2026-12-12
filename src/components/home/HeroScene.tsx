import { useEffect, useRef } from 'react'

/* Home hero: a still render of Malik's desk with two live layers on top, as on the reference.
   - The head looks toward the cursor while it is over the scene: a sprite of pre-rendered frames (-35° to +55°, 5° apart)
     sits over the head. The base image has a slightly smaller head, so any frame covers it.
   - The monitor plays a Nomi recording, warped onto the screen's corners with matrix3d.
   Positions are fractions of the framed hero image (2000 × 1153). */

const RATIO = 2000 / 1153
const MAX_WIDTH = 648
const HEAD = { left: 35.393, top: 28.404, width: 8.21, height: 23.013 }
const HEAD_FRAMES = 19
const HEAD_REST = 7 // frame for 0°, looking at the monitor
// Gentle range and speed: up to 15° away (toward the monitor) or 25° toward the viewer, at 30° a second
const TURN_AWAY = 15
const TURN_TOWARD = 25
const TURN_SPEED = 30
const FIRST_ANGLE = -35 // frame 0; each next frame turns 5° further toward the viewer
// Where the scene's drawing sits in the image (shelf's left edge to plant's right edge)
const SCENE = { left: 0.062, right: 0.923, top: 0.122, bottom: 0.848 }

/* Direction the nose points on screen for each frame. In the render the head faces ~150° (world yaw,
   measured from +x toward +z), the screen's right is 140° and the viewer is at 230°; the camera looks
   down 30°, so a turn toward the viewer also points the face down the screen. */
const NOSE = Array.from({ length: HEAD_FRAMES }, (_, i) => {
  const yaw = (150 + FIRST_ANGLE + i * 5) * Math.PI / 180
  const x = Math.cos(yaw - 140 * Math.PI / 180), y = 0.5 * Math.cos(yaw - 230 * Math.PI / 180)
  const length = Math.hypot(x, y)
  return [x / length, y / length]
})

// The frame whose face points closest to the cursor's direction from the head.
function frameFacing(dx: number, dy: number) {
  const length = Math.hypot(dx, dy)
  let best = HEAD_REST, score = -Infinity
  NOSE.forEach(([x, y], i) => { const s = (x * dx + y * dy) / length; if (s > score) { score = s; best = i } })
  return best
}

// Monitor screen corners (TL, TR, BR, BL) as fractions of the image
const SCREEN: [number, number][] = [[0.49342, 0.2329], [0.63651, 0.30961], [0.62973, 0.4651], [0.49023, 0.3794]]
// Area of the Nomi recording that is the app's screen (the file shows it inside a laptop mockup)
const CLIP = { x: 160, y: 122, w: 880, h: 500, videoW: 1200, videoH: 800 }
const NOMI = '/Nomi Product Files/02-five-question-practice'

// Homography that maps the unit square onto the quad, as a CSS matrix3d.
function quadMatrix(w: number, h: number, q: [number, number][]) {
  const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = q
  const dx1 = x1 - x2, dx2 = x3 - x2, dx3 = x0 - x1 + x2 - x3
  const dy1 = y1 - y2, dy2 = y3 - y2, dy3 = y0 - y1 + y2 - y3
  const det = dx1 * dy2 - dx2 * dy1
  const g = (dx3 * dy2 - dx2 * dy3) / det
  const hh = (dx1 * dy3 - dx3 * dy1) / det
  const a = x1 - x0 + g * x1, b = x3 - x0 + hh * x3, c = x0
  const d = y1 - y0 + g * y1, e = y3 - y0 + hh * y3, f = y0
  // Scale the source rectangle (w × h px) down to the unit square first.
  return `matrix3d(${a / w},${d / w},0,${g / w},${b / h},${e / h},0,${hh / h},0,0,1,0,${c},${f},0,1)`
}

export function HeroScene() {
  const frameRef = useRef<HTMLSpanElement>(null)
  const headRef = useRef<HTMLSpanElement>(null)
  const screenRef = useRef<HTMLSpanElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)

  // Size the scene to the space left (capped at 648px), then fit the screen layer to the monitor.
  useEffect(() => {
    const frame = frameRef.current, screen = screenRef.current, slot = frame?.parentElement
    if (!frame || !screen || !slot) return
    const sizeScene = () => {
      const { width, height } = slot.getBoundingClientRect()
      frame.style.setProperty('--scene-w', `${Math.floor(Math.min(width, MAX_WIDTH, height * RATIO))}px`)
    }
    const fitScreen = () => {
      const { width, height } = frame.getBoundingClientRect()
      if (!width) return
      screen.style.transform = quadMatrix(CLIP.w, CLIP.h, SCREEN.map(([x, y]) => [x * width, y * height]))
    }
    sizeScene(); fitScreen()
    const slotObserver = new ResizeObserver(sizeScene)
    const frameObserver = new ResizeObserver(fitScreen)
    slotObserver.observe(slot); frameObserver.observe(frame)
    return () => { slotObserver.disconnect(); frameObserver.disconnect() }
  }, [])

  // Play the recording only while the hero is on screen, and never with reduced motion.
  useEffect(() => {
    const video = videoRef.current
    if (!video) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (reduced.matches) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        if (!video.src) video.src = `${NOMI}.mp4`
        video.play().catch(() => undefined)
      } else video.pause()
    })
    observer.observe(video)
    return () => { observer.disconnect(); video.pause() }
  }, [])

  // Head looks toward the cursor while it is over the scene (shelf to plant); otherwise it rests.
  useEffect(() => {
    const head = headRef.current, frame = frameRef.current
    if (!head || !frame) return
    const show = (index: number) => { head.style.backgroundPositionX = `${index / (HEAD_FRAMES - 1) * 100}%` }
    show(HEAD_REST)
    const canFollow = window.matchMedia('(hover: hover) and (pointer: fine)').matches
      && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!canFollow) return
    // Turns at one steady speed whatever the cursor does, and only a little either way.
    let target = HEAD_REST, current = HEAD_REST, raf = 0, last = 0
    const tick = (now: number) => {
      const step = Math.min(now - last, 50) / 1000 * TURN_SPEED / 5
      last = now
      current = target > current ? Math.min(target, current + step) : Math.max(target, current - step)
      show(Math.round(current))
      raf = current === target ? 0 : requestAnimationFrame(tick)
    }
    const aim = (next: number) => {
      target = Math.max(HEAD_REST - TURN_AWAY / 5, Math.min(HEAD_REST + TURN_TOWARD / 5, next))
      if (!raf && target !== current) { last = performance.now(); raf = requestAnimationFrame(tick) }
    }
    const onMove = (event: PointerEvent) => {
      const scene = frame.getBoundingClientRect()
      const x = (event.clientX - scene.left) / scene.width, y = (event.clientY - scene.top) / scene.height
      const pad = 24 / scene.width
      const inside = x > SCENE.left - pad && x < SCENE.right + pad && y > SCENE.top - pad && y < SCENE.bottom + pad
      if (!inside) return aim(HEAD_REST)
      const box = head.getBoundingClientRect()
      const dx = event.clientX - (box.left + box.width / 2), dy = event.clientY - (box.top + box.height * 0.3)
      if (Math.hypot(dx, dy) < box.width * 0.4) return aim(HEAD_REST)
      aim(frameFacing(dx, dy))
    }
    const onLeave = () => aim(HEAD_REST)
    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    return () => {
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', onLeave)
      cancelAnimationFrame(raf)
    }
  }, [])

  return <span className="hm-scene" ref={frameRef}>
    <img className="hm-scene-base" src="/hero/malik-desk-2000.webp" srcSet="/hero/malik-desk-1200.webp 1200w, /hero/malik-desk-2000.webp 2000w" sizes="(max-width: 639px) 116vw, 648px" alt="" width={2000} height={1153} decoding="async" fetchPriority="high" />
    <span className="hm-scene-screen" ref={screenRef} style={{ width: CLIP.w, height: CLIP.h }}>
      <video ref={videoRef} poster={`${NOMI}.jpg`} muted loop playsInline preload="none"
        style={{ left: -CLIP.x, top: -CLIP.y, width: CLIP.videoW, height: CLIP.videoH }} />
      <span className="hm-scene-glare" />
    </span>
    <span className="hm-scene-head" ref={headRef}
      style={{ left: `${HEAD.left}%`, top: `${HEAD.top}%`, width: `${HEAD.width}%`, height: `${HEAD.height}%`, backgroundSize: `${HEAD_FRAMES * 100}% 100%` }} />
  </span>
}
