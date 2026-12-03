import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { makeStudioEnvironment } from './studioEnv'
import { SHOP_NAME } from '../config'
import { buildPhone, loadPhoneGLB, disposeObject } from './buildPhone'
import { sample, sampleLook, lerp } from './timeline'

const GLB_URL = import.meta.env.VITE_PHONE_GLB || ''
const FILL = 0.7

function webglAvailable() {
  try {
    const c = document.createElement('canvas')
    const gl = c.getContext('webgl2') || c.getContext('webgl')
    gl?.getExtension('WEBGL_lose_context')?.loseContext()
    return !!gl
  } catch {
    return false
  }
}

function formatDeviceTime(now = new Date()) {
  const h = now.getHours() % 12 || 12
  const m = String(now.getMinutes()).padStart(2, '0')
  return `${h}:${m}`
}

function StaticPhone() {
  const [time, setTime] = useState(() => formatDeviceTime())

  useEffect(() => {
    const id = setInterval(() => setTime(formatDeviceTime()), 5000)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="static-phone" aria-hidden="true">
      <div className="static-phone__body">
        <div className="static-phone__screen">
          <span>{time}</span>
        </div>
      </div>
    </div>
  )
}

export default function PhoneScene({ onReady }) {
  const hostRef = useRef(null)
  const bgRef = useRef(null)
  const [state, setState] = useState(() => (webglAvailable() ? 'loading' : 'fallback'))

  useEffect(() => {
    if (!webglAvailable()) return
    const host = hostRef.current
    const bgEl = bgRef.current
    if (!host) return

    const canvas = document.createElement('canvas')
    canvas.className = 'scene-canvas'
    canvas.setAttribute('aria-hidden', 'true')
    host.appendChild(canvas)

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const finePointer = window.matchMedia('(pointer: fine)').matches
    const isMobile = () => window.innerWidth < 760

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      })
    } catch {
      canvas.remove()
      queueMicrotask(() => setState('fallback'))
      return
    }

    const maxDpr = isMobile() ? 1.5 : 2
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr))
    renderer.setClearColor(0x000000, 0)
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 0.96

    const scene = new THREE.Scene()
    const envTex = makeStudioEnvironment(renderer)
    scene.environment = envTex

    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100)
    camera.position.set(0, 0, 10)

    const keyLight = new THREE.DirectionalLight(0xfff0dc, 1.45)
    keyLight.position.set(3, 5, 6)
    const rimLight = new THREE.DirectionalLight(0xe58a4c, 1.85)
    rimLight.position.set(-5, 2, -4)
    const fill = new THREE.HemisphereLight(0xfff2e4, 0x4d220c, 0.95)
    scene.add(keyLight, rimLight, fill)

    const flight = new THREE.Group()
    scene.add(flight)

    let disposed = false
    let phone = null
    let running = false
    let rafId = 0
    const visible = new Set()
    let anchors = []

    let lastW = 0, lastH = 0
    const resize = (force) => {
      const w = window.innerWidth
      const h = window.innerHeight || 1
      if (!force && w === lastW && Math.abs(h - lastH) < 140) return
      lastW = w
      lastH = h
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
      measure()
    }

    function measure() {
      const els = [...document.querySelectorAll('[data-scene]')].sort(
        (a, b) => Number(a.dataset.scene) - Number(b.dataset.scene)
      )
      anchors = els.map((el) => el.getBoundingClientRect().top + window.scrollY)
    }

    const computeP = (y) => {
      if (anchors.length < 2) return 0
      if (y <= anchors[0]) return 0
      for (let i = 0; i < anchors.length - 1; i++) {
        if (y < anchors[i + 1]) return i + (y - anchors[i]) / Math.max(1, anchors[i + 1] - anchors[i])
      }
      return anchors.length - 1
    }

    const mouse = { tx: 0, ty: 0, x: 0, y: 0 }
    const onPointer = (e) => {
      mouse.tx = (e.clientX / window.innerWidth) * 2 - 1
      mouse.ty = 1 - (e.clientY / window.innerHeight) * 2
    }
    if (finePointer && !reduceMotion) {
      window.addEventListener('pointermove', onPointer, { passive: true })
    }

    let lastMinuteKey = ''
    const syncDeviceClock = () => {
      if (!phone?.userData?.updateClock) return
      const now = new Date()
      const minuteKey = `${now.getFullYear()}-${now.getMonth()}-${now.getDate()}-${now.getHours()}:${now.getMinutes()}`
      if (minuteKey !== lastMinuteKey) {
        lastMinuteKey = minuteKey
        phone.userData.updateClock(now)
      }
    }
    const clockInterval = setInterval(syncDeviceClock, 2000)

    const clock = new THREE.Clock()
    const cur = { x: 0, y: -2, s: 0.9, yaw: 20, pitch: 0, roll: 0 }
    let first = true
    let lastLookKey = ''

    const frame = () => {
      if (!running) return
      rafId = requestAnimationFrame(frame)
      const dt = Math.min(clock.getDelta(), 0.05)
      const t = clock.elapsedTime

      syncDeviceClock()

      const pose = sample(computeP(window.scrollY), isMobile())
      if (first) {
        Object.assign(cur, pose)
        first = false
      }

      const k = reduceMotion ? 1 : 1 - Math.exp(-dt * 4.2)
      const ky = reduceMotion ? 1 : 1 - Math.exp(-dt * 3.4)
      cur.x = lerp(cur.x, pose.x, k)
      cur.y = lerp(cur.y, pose.y, k)
      cur.s = lerp(cur.s, pose.s, k)
      cur.pitch = lerp(cur.pitch, pose.pitch, k)
      cur.roll = lerp(cur.roll, pose.roll, k)
      cur.yaw = lerp(cur.yaw, pose.yaw, ky)

      mouse.x = lerp(mouse.x, mouse.tx, 1 - Math.exp(-dt * 2.2))
      mouse.y = lerp(mouse.y, mouse.ty, 1 - Math.exp(-dt * 2.2))

      const halfH = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z
      const halfW = halfH * camera.aspect
      const idle = reduceMotion ? 0 : 1
      const float = Math.sin(t * 1.4) * 0.03 * idle

      flight.position.set(
        cur.x * halfW + mouse.x * 0.1 * idle,
        cur.y * halfH + float * halfH,
        0
      )
      flight.scale.setScalar(halfH * 2 * FILL * cur.s)
      const d = THREE.MathUtils.degToRad
      flight.rotation.set(
        d(cur.pitch + mouse.y * 4 * idle + Math.sin(t * 1.1) * 1.2 * idle),
        d(cur.yaw + mouse.x * 8 * idle + Math.sin(t * 0.7) * 2 * idle),
        d(cur.roll),
        'YXZ'
      )

      const look = sampleLook(pose)
      keyLight.intensity = look.key * 0.58
      const key = `${look.bg}|${look.glow}|${look.gx.toFixed(0)}|${look.gy.toFixed(0)}|${look.glowA.toFixed(2)}`
      if (key !== lastLookKey && bgEl) {
        lastLookKey = key
        bgEl.style.background =
          `radial-gradient(60% 65% at ${look.gx}% ${look.gy}%, rgba(${look.glow.join(',')},${look.glowA}), transparent 70%), rgb(${look.bg.join(',')})`
      }

      renderer.render(scene, camera)
    }

    const start = () => {
      if (running || disposed || !phone) return
      running = true
      clock.getDelta()
      rafId = requestAnimationFrame(frame)
    }
    const stop = () => {
      running = false
      cancelAnimationFrame(rafId)
    }
    const sync = () => {
      if (visible.size > 0 && !document.hidden) {
        syncDeviceClock()
        start()
      } else {
        stop()
      }
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target)
          else visible.delete(e.target)
        }
        sync()
      },
      { threshold: 0 }
    )
    const observeScenes = () => {
      document.querySelectorAll('[data-scene]').forEach((el) => {
        if (el.dataset.scene !== '4') io.observe(el)
      })
    }

    const onVisibility = () => sync()
    const onResize = () => resize(false)
    const onLost = (e) => {
      e.preventDefault()
      stop()
    }
    const onRestored = () => sync()
    document.addEventListener('visibilitychange', onVisibility)
    window.addEventListener('resize', onResize)
    canvas.addEventListener('webglcontextlost', onLost)
    canvas.addEventListener('webglcontextrestored', onRestored)

    const ro = new ResizeObserver(() => measure())
    ro.observe(document.body)

    resize(true)
    observeScenes()

    ;(async () => {
      let model
      if (GLB_URL) {
        try {
          model = await loadPhoneGLB(GLB_URL)
        } catch (err) {
          console.warn('GLB failed, using procedural phone', err)
        }
      }
      if (!model) model = buildPhone({ label: SHOP_NAME })
      if (disposed) {
        disposeObject(model)
        return
      }
      phone = model
      syncDeviceClock()
      flight.add(phone)
      measure()
      canvas.classList.add('is-ready')
      setState('ready')
      onReady?.()
      sync()
    })()

    return () => {
      disposed = true
      clearInterval(clockInterval)
      stop()
      io.disconnect()
      ro.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointermove', onPointer)
      canvas.removeEventListener('webglcontextlost', onLost)
      canvas.removeEventListener('webglcontextrestored', onRestored)
      if (phone) disposeObject(phone)
      envTex.dispose()
      renderer.dispose()
      renderer.forceContextLoss?.()
      canvas.remove()
    }
  }, [onReady])

  return (
    <>
      <div ref={bgRef} className="scene-bg" aria-hidden="true" />
      {state === 'fallback' ? (
        <StaticPhone />
      ) : (
        <div ref={hostRef} className="scene-host" aria-hidden="true" />
      )}
    </>
  )
}