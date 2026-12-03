export const DESKTOP = [
  { x: 0.40,  y: -0.02, s: 1.0,  yaw: -38, pitch: 8,   roll: -6 },
  { x: -0.40, y: 0.02,  s: 1.0,  yaw: 30,  pitch: 4,   roll: 7 },
  { x: 0.36,  y: -0.34, s: 1.34, yaw: 160, pitch: 14,  roll: -4 },
  { x: -0.32, y: 0.0,   s: 1.02, yaw: 84,  pitch: -4,  roll: -10 },
  { x: 0.0,   y: -2.0,  s: 0.9,  yaw: 20,  pitch: 0,   roll: 0 },
  { x: 0.36,  y: -0.02, s: 0.96, yaw: -16, pitch: 5,   roll: -3 },
]

export const MOBILE = [
  { x: 0.0, y: -0.28, s: 0.5,  yaw: -30, pitch: 8,  roll: -5 },
  { x: 0.0, y: 0.36,  s: 0.58, yaw: 30,  pitch: 4,  roll: 6 },
  { x: 0.0, y: -0.52, s: 0.84, yaw: 160, pitch: 14, roll: -3 },
  { x: 0.0, y: 0.36,  s: 0.58, yaw: 84,  pitch: -4, roll: -8 },
  { x: 0.0, y: -2.0,  s: 0.8,  yaw: 20,  pitch: 0,  roll: 0 },
  { x: 0.0, y: 0.34,  s: 0.6,  yaw: -14, pitch: 5,  roll: -3 },
]

// Balanced iPhone 17 Pro Max orange scene looks
export const LOOKS = [
  { bg: [12, 10, 9],     glow: [219, 94, 34],  gx: 72, gy: 52, glowA: 0.30, key: 2.5 },
  { bg: [241, 233, 220], glow: [224, 122, 62], gx: 28, gy: 50, glowA: 0.25, key: 2.1 },
  { bg: [9, 8, 8],       glow: [212, 86, 28],  gx: 64, gy: 62, glowA: 0.36, key: 2.8 },
  { bg: [233, 222, 206], glow: [216, 114, 56], gx: 30, gy: 50, glowA: 0.22, key: 2.1 },
  { bg: [244, 239, 230], glow: [224, 122, 62], gx: 50, gy: 50, glowA: 0.0,  key: 2.1 },
  { bg: [12, 10, 9],     glow: [219, 94, 34],  gx: 66, gy: 52, glowA: 0.32, key: 2.5 },
]

export const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
export const smooth = (t) => t * t * (3 - 2 * t)
export const clamp01 = (v) => Math.min(1, Math.max(0, v))
export const lerp = (a, b, t) => a + (b - a) * t

const HOLD = [0, 0, 0, 0, 0.82, 0]

export function sample(p, mobile) {
  const K = mobile ? MOBILE : DESKTOP
  const last = K.length - 1
  const cp = Math.min(last, Math.max(0, Number.isFinite(p) ? p : 0))
  const i = Math.min(last - 1, Math.floor(cp))
  const f = cp - i
  const hold = HOLD[i] || 0
  const t = ease(clamp01((f - hold) / (1 - hold)))
  const arc = Math.sin(t * Math.PI)
  const a = K[i], b = K[i + 1]
  const lookT = smooth(clamp01((f - 0.2) / 0.55))
  return {
    x: lerp(a.x, b.x, t),
    y: lerp(a.y, b.y, t) - arc * 0.1,
    s: lerp(a.s, b.s, t) * (1 + arc * 0.06),
    yaw: lerp(a.yaw, b.yaw, t),
    pitch: lerp(a.pitch, b.pitch, t),
    roll: lerp(a.roll, b.roll, t),
    moving: arc,
    from: i,
    to: i + 1,
    lookT: i === 4 ? smooth(clamp01((f - 0.7) / 0.28)) : lookT,
  }
}

export function sampleLook(pose) {
  const A = LOOKS[pose.from], B = LOOKS[pose.to]
  const t = pose.lookT
  const mix = (u, v) => u.map((c, k) => Math.round(lerp(c, v[k], t)))
  return {
    bg: mix(A.bg, B.bg),
    glow: mix(A.glow, B.glow),
    gx: lerp(A.gx, B.gx, t),
    gy: lerp(A.gy, B.gy, t),
    glowA: lerp(A.glowA, B.glowA, t),
    key: lerp(A.key, B.key, t),
  }
}