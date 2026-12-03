import * as THREE from 'three'

/**
 * Procedural iPhone 17 Pro Max (Orange) built from Three.js primitives.
 * Normalised to 1 unit tall, centred, screen facing +Z.
 */
const W = 7.76, H = 16.3, D = 0.825, R = 1.12

function roundedRect(w, h, r) {
  const s = new THREE.Shape()
  const x = -w / 2, y = -h / 2
  s.moveTo(x + r, y)
  s.lineTo(x + w - r, y); s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0, false)
  s.lineTo(x + w, y + h - r); s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2, false)
  s.lineTo(x + r, y + h); s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI, false)
  s.lineTo(x, y + r); s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5, false)
  return s
}

function shapeGeo(w, h, r, seg = 48) {
  const g = new THREE.ShapeGeometry(roundedRect(w, h, r), seg)
  const uv = g.attributes.uv, pos = g.attributes.position
  for (let i = 0; i < uv.count; i++) uv.setXY(i, pos.getX(i) / w + 0.5, pos.getY(i) / h + 0.5)
  return g
}

function slab(w, h, r, depth, bevel, segs = 8) {
  const g = new THREE.ExtrudeGeometry(roundedRect(w - bevel * 2, h - bevel * 2, Math.max(0.05, r - bevel)), {
    depth: depth - bevel * 2,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: segs,
    curveSegments: 64,
  })
  g.translate(0, 0, -(depth - bevel * 2) / 2)
  return g
}

/**
 * Builds an accurate 3D Apple logo mesh (body + leaf) scaled to target height.
 */
function createAppleLogoMesh(material, targetHeight = 1.62) {
  const body = new THREE.Shape()
  body.moveTo(0.0, 0.37)
  body.bezierCurveTo(0.14, 0.45, 0.34, 0.45, 0.46, 0.35)
  body.bezierCurveTo(0.54, 0.28, 0.58, 0.19, 0.59, 0.14)
  body.bezierCurveTo(0.44, 0.08, 0.43, -0.11, 0.57, -0.20)
  body.bezierCurveTo(0.53, -0.32, 0.45, -0.45, 0.34, -0.52)
  body.bezierCurveTo(0.25, -0.57, 0.14, -0.54, 0.03, -0.54)
  body.bezierCurveTo(-0.08, -0.54, -0.19, -0.57, -0.29, -0.52)
  body.bezierCurveTo(-0.42, -0.45, -0.54, -0.26, -0.57, -0.05)
  body.bezierCurveTo(-0.60, 0.16, -0.49, 0.36, -0.32, 0.42)
  body.bezierCurveTo(-0.20, 0.46, -0.09, 0.41, 0.0, 0.37)

  const leaf = new THREE.Shape()
  leaf.moveTo(0.02, 0.45)
  leaf.bezierCurveTo(0.02, 0.62, 0.14, 0.76, 0.30, 0.79)
  leaf.bezierCurveTo(0.31, 0.62, 0.19, 0.47, 0.02, 0.45)

  const extrudeSettings = {
    depth: 0.008,
    bevelEnabled: true,
    bevelThickness: 0.003,
    bevelSize: 0.003,
    bevelSegments: 4,
    curveSegments: 64,
  }

  const bodyGeo = new THREE.ExtrudeGeometry(body, extrudeSettings)
  const leafGeo = new THREE.ExtrudeGeometry(leaf, extrudeSettings)

  const group = new THREE.Group()
  const bodyMesh = new THREE.Mesh(bodyGeo, material)
  const leafMesh = new THREE.Mesh(leafGeo, material)
  group.add(bodyMesh, leafMesh)

  const box = new THREE.Box3().setFromObject(group)
  const size = box.getSize(new THREE.Vector3())
  const center = box.getCenter(new THREE.Vector3())
  const scale = targetHeight / (size.y || 1)

  bodyMesh.position.sub(center)
  leafMesh.position.sub(center)
  group.scale.set(scale, scale, 1)

  return group
}

/* ---------- textures ---------- */
function canvas(w, h) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  return c
}

function makeGrain() {
  const c = canvas(256, 256), ctx = c.getContext('2d')
  for (let y = 0; y < 256; y++) {
    const v = 212 + Math.random() * 43
    ctx.fillStyle = `rgb(${v},${v},${v})`
    ctx.fillRect(0, y, 256, 1)
  }
  for (let i = 0; i < 2500; i++) {
    const v = 198 + Math.random() * 57
    ctx.fillStyle = `rgb(${v},${v},${v})`
    ctx.fillRect(Math.random() * 256, Math.random() * 256, 1, 1)
  }
  const t = new THREE.CanvasTexture(c)
  t.wrapS = t.wrapT = THREE.RepeatWrapping
  t.repeat.set(3, 6)
  return t
}

function getDeviceDateTime(now = new Date()) {
  const hours = now.getHours()
  const minutes = String(now.getMinutes()).padStart(2, '0')
  const displayHour = hours % 12 === 0 ? 12 : hours % 12
  const timeStr = `${displayHour}:${minutes}`

  const weekday = now.toLocaleDateString(undefined, { weekday: 'long' })
  const day = now.toLocaleDateString(undefined, { day: 'numeric' })
  const month = now.toLocaleDateString(undefined, { month: 'long' })
  const dateStr = `${weekday}, ${day} ${month}`

  return { timeStr, dateStr }
}

function drawLockScreen(ctx, w, h, label, now = new Date()) {
  const { timeStr, dateStr } = getDeviceDateTime(now)
  ctx.clearRect(0, 0, w, h)

  const bg = ctx.createLinearGradient(0, 0, w * 0.6, h)
  bg.addColorStop(0, '#241108')
  bg.addColorStop(0.5, '#692b0e')
  bg.addColorStop(1, '#140908')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, w, h)

  const ribbon = (y0, amp, col, a) => {
    ctx.beginPath()
    ctx.moveTo(-20, h)
    ctx.lineTo(-20, y0)
    ctx.bezierCurveTo(w * 0.25, y0 - amp, w * 0.55, y0 + amp * 1.2, w + 20, y0 - amp * 0.4)
    ctx.lineTo(w + 20, h)
    ctx.closePath()
    const g = ctx.createLinearGradient(0, y0 - amp, w, y0 + amp)
    g.addColorStop(0, col[0])
    g.addColorStop(1, col[1])
    ctx.globalAlpha = a
    ctx.fillStyle = g
    ctx.fill()
    ctx.globalAlpha = 1
  }

  ribbon(h * 0.52, 140, ['#d97b38', '#b84b18'], 0.88)
  ribbon(h * 0.64, 120, ['#e59252', '#9e3b10'], 0.82)
  ribbon(h * 0.76, 100, ['#c96324', '#6b2009'], 0.88)
  ribbon(h * 0.88, 70, ['#331207', '#140908'], 0.94)

  const glow = ctx.createRadialGradient(w * 0.8, h * 0.62, 10, w * 0.8, h * 0.62, w * 0.7)
  glow.addColorStop(0, 'rgba(255, 196, 140, 0.42)')
  glow.addColorStop(1, 'rgba(255, 196, 140, 0)')
  ctx.fillStyle = glow
  ctx.fillRect(0, 0, w, h)

  // Slimmer Dynamic Island
  const iw = w * 0.23, ih = w * 0.068
  const ix = (w - iw) / 2, iy = h * 0.019
  ctx.fillStyle = '#000'
  ctx.beginPath()
  ctx.roundRect(ix, iy, iw, ih, ih / 2)
  ctx.fill()

  ctx.fillStyle = '#0b0d1a'
  ctx.beginPath()
  ctx.arc(w / 2 + iw * 0.28, iy + ih / 2, ih * 0.22, 0, Math.PI * 2)
  ctx.fill()

  // Status bar
  ctx.fillStyle = '#fff'
  ctx.textAlign = 'left'
  ctx.font = '600 28px "Geist", system-ui, -apple-system, sans-serif'
  ctx.fillText(timeStr, w * 0.085, h * 0.039)

  ctx.textAlign = 'right'
  const bx = w * 0.915
  ctx.fillStyle = '#fff'
  ctx.beginPath()
  ctx.roundRect(bx - 54, h * 0.021, 48, 22, 6)
  ctx.globalAlpha = 0.9
  ctx.fill()
  ctx.globalAlpha = 1
  ctx.fillRect(bx - 4, h * 0.021 + 7, 3.5, 8)

  for (let i = 0; i < 4; i++) {
    ctx.fillRect(bx - 148 + i * 10, h * 0.021 + 21 - (i + 1) * 4.5, 7, (i + 1) * 4.5)
  }

  // Live Device Date & Clock
  ctx.textAlign = 'center'
  ctx.fillStyle = 'rgba(255,255,255,0.92)'
  ctx.font = '600 35px "Geist", system-ui, -apple-system, sans-serif'
  ctx.fillText(dateStr, w / 2, h * 0.118)

  ctx.font = '700 236px "Bricolage Grotesque", "Geist", system-ui, -apple-system, sans-serif'
  const cg = ctx.createLinearGradient(0, h * 0.12, 0, h * 0.25)
  cg.addColorStop(0, 'rgba(255,255,255,0.98)')
  cg.addColorStop(1, 'rgba(255,225,198,0.82)')
  ctx.fillStyle = cg
  ctx.fillText(timeStr, w / 2, h * 0.245)

  // Shop name pill
  ctx.font = '700 36px "Bricolage Grotesque", "Geist", system-ui, sans-serif'
  const cleanLabel = (label || '').toUpperCase()
  const tw = ctx.measureText(cleanLabel).width + 72
  ctx.fillStyle = 'rgba(0,0,0,0.28)'
  ctx.beginPath()
  ctx.roundRect((w - tw) / 2, h * 0.835, tw, 72, 36)
  ctx.fill()
  ctx.fillStyle = '#fff'
  ctx.fillText(cleanLabel, w / 2, h * 0.835 + 48)

  // Flashlight & Camera shortcuts
  for (const x of [w * 0.14, w * 0.86]) {
    ctx.fillStyle = 'rgba(20,10,6,0.55)'
    ctx.beginPath()
    ctx.arc(x, h * 0.935, 42, 0, Math.PI * 2)
    ctx.fill()
    ctx.strokeStyle = '#fff'
    ctx.lineWidth = 4.5
    ctx.beginPath()
    if (x < w / 2) {
      ctx.roundRect(x - 11, h * 0.935 - 17, 22, 34, 6)
    } else {
      ctx.roundRect(x - 19, h * 0.935 - 13, 38, 26, 7)
    }
    ctx.stroke()
  }

  ctx.fillStyle = 'rgba(255,255,255,0.85)'
  ctx.beginPath()
  ctx.roundRect(w * 0.34, h * 0.982, w * 0.32, 9, 4.5)
  ctx.fill()
}

function makeScreenTexture(label) {
  const w = 780
  const h = Math.round(780 * ((H - 0.22) / (W - 0.22)))
  const c = canvas(w, h)
  const ctx = c.getContext('2d')

  drawLockScreen(ctx, w, h, label, new Date())

  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = 8

  t.userData.updateClock = (now = new Date()) => {
    drawLockScreen(ctx, w, h, label, now)
    t.needsUpdate = true
  }

  return t
}

function makeSheen() {
  const c = canvas(256, 512), ctx = c.getContext('2d')
  const g = ctx.createLinearGradient(0, 0, 256, 512)
  g.addColorStop(0, 'rgba(255,255,255,0)')
  g.addColorStop(0.32, 'rgba(255,255,255,0)')
  g.addColorStop(0.42, 'rgba(255,255,255,0.52)')
  g.addColorStop(0.5, 'rgba(255,255,255,0)')
  g.addColorStop(0.7, 'rgba(255,255,255,0.16)')
  g.addColorStop(0.78, 'rgba(255,255,255,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, 256, 512)
  return new THREE.CanvasTexture(c)
}

function makeLensTexture(isMain = false) {
  const c = canvas(512, 512), ctx = c.getContext('2d')

  ctx.fillStyle = '#050507'
  ctx.fillRect(0, 0, 512, 512)

  const coat = ctx.createRadialGradient(256, 256, 35, 256, 256, 248)
  if (isMain) {
    coat.addColorStop(0, 'rgba(10, 12, 22, 0.95)')
    coat.addColorStop(0.38, 'rgba(22, 34, 68, 0.65)')
    coat.addColorStop(0.72, 'rgba(36, 24, 58, 0.45)')
    coat.addColorStop(1, 'rgba(6, 6, 9, 0.98)')
  } else {
    coat.addColorStop(0, 'rgba(8, 9, 14, 0.96)')
    coat.addColorStop(0.45, 'rgba(18, 25, 48, 0.52)')
    coat.addColorStop(0.78, 'rgba(28, 20, 44, 0.35)')
    coat.addColorStop(1, 'rgba(5, 5, 8, 0.98)')
  }
  ctx.fillStyle = coat
  ctx.beginPath()
  ctx.arc(256, 256, 248, 0, Math.PI * 2)
  ctx.fill()

  const pupilR = isMain ? 104 : 86
  const pupil = ctx.createRadialGradient(256, 256, 4, 256, 256, pupilR)
  pupil.addColorStop(0, '#010102')
  pupil.addColorStop(0.7, '#060812')
  pupil.addColorStop(1, 'rgba(14, 18, 34, 0.35)')
  ctx.fillStyle = pupil
  ctx.beginPath()
  ctx.arc(256, 256, pupilR, 0, Math.PI * 2)
  ctx.fill()

  ctx.lineWidth = 2
  ctx.strokeStyle = 'rgba(140, 165, 220, 0.14)'
  ctx.beginPath()
  ctx.arc(256, 256, 178, 0, Math.PI * 2)
  ctx.stroke()

  ctx.strokeStyle = 'rgba(160, 140, 220, 0.12)'
  ctx.beginPath()
  ctx.arc(256, 256, pupilR + 12, 0, Math.PI * 2)
  ctx.stroke()

  const hl = ctx.createRadialGradient(196, 188, 4, 205, 198, 92)
  hl.addColorStop(0, 'rgba(255, 248, 242, 0.26)')
  hl.addColorStop(0.5, 'rgba(180, 200, 255, 0.08)')
  hl.addColorStop(1, 'rgba(255, 255, 255, 0)')
  ctx.fillStyle = hl
  ctx.beginPath()
  ctx.arc(215, 208, 92, 0, Math.PI * 2)
  ctx.fill()

  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  return t
}

export function buildPhone({ label = 'Safe Mobiles' } = {}) {
  const root = new THREE.Group()
  const phone = new THREE.Group()
  root.add(phone)

  /* ---------- materials (Natural iPhone 17 Pro Max Orange) ---------- */
  const grain = makeGrain()

  const frameMat = new THREE.MeshPhysicalMaterial({
    color: 0xd6601e,
    metalness: 0.62,
    roughness: 0.42,
    roughnessMap: grain,
    clearcoat: 0.15,
    clearcoatRoughness: 0.38,
    envMapIntensity: 1.05,
  })

  const lensRingMat = new THREE.MeshPhysicalMaterial({
    color: 0xc85719,
    metalness: 0.78,
    roughness: 0.28,
    envMapIntensity: 1.05,
  })

  const buttonMat = new THREE.MeshPhysicalMaterial({
    color: 0xda6624,
    metalness: 0.85,
    roughness: 0.22,
    envMapIntensity: 1.15,
  })

  const appleLogoMat = new THREE.MeshPhysicalMaterial({
    color: 0xe98f52,
    metalness: 0.75,
    roughness: 0.22,
    clearcoat: 0.55,
    clearcoatRoughness: 0.16,
    envMapIntensity: 1.2,
  })

  const backMat = new THREE.MeshPhysicalMaterial({
    color: 0xd25c1a,
    metalness: 0.52,
    roughness: 0.46,
    roughnessMap: grain,
    envMapIntensity: 1.0,
  })

  const backGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0xdc6724,
    metalness: 0.22,
    roughness: 0.32,
    clearcoat: 0.7,
    clearcoatRoughness: 0.2,
    envMapIntensity: 1.05,
  })

  const blackGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0x030303,
    metalness: 0,
    roughness: 0.05,
    clearcoat: 1,
    clearcoatRoughness: 0.02,
    envMapIntensity: 1.5,
  })

  const darkMat = new THREE.MeshStandardMaterial({
    color: 0x070708,
    roughness: 0.58,
    metalness: 0.25,
  })

  const screenTex = makeScreenTexture(label)
  const screenMat = new THREE.MeshBasicMaterial({ map: screenTex, toneMapped: false })
  const sheenMat = new THREE.MeshBasicMaterial({
    map: makeSheen(),
    transparent: true,
    opacity: 0.5,
    depthWrite: false,
    toneMapped: false,
  })
  const coverGlassMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.06,
    roughness: 0.01,
    metalness: 0,
    clearcoat: 1,
    clearcoatRoughness: 0.01,
    envMapIntensity: 2.3,
    depthWrite: false,
  })

  const lensTexMain = makeLensTexture(true)
  const lensTexSub = makeLensTexture(false)
  const lensCoatMainMat = new THREE.MeshBasicMaterial({ map: lensTexMain, toneMapped: false })
  const lensCoatSubMat = new THREE.MeshBasicMaterial({ map: lensTexSub, toneMapped: false })

  const flashMat = new THREE.MeshStandardMaterial({
    color: 0xfff2d6,
    emissive: 0xffdfb0,
    emissiveIntensity: 0.55,
    roughness: 0.35,
  })

  /* ---------- frame ---------- */
  phone.add(new THREE.Mesh(slab(W, H, R, D, 0.095, 10), frameMat))

  for (const y of [H / 2 - 0.018, -H / 2 + 0.018]) {
    const band = new THREE.Mesh(new THREE.BoxGeometry(W - 2.5, 0.022, D * 0.34), darkMat)
    band.position.set(0, y, 0)
    phone.add(band)
  }
  for (const x of [-W / 2 + 0.015, W / 2 - 0.015]) {
    for (const y of [H / 2 - 1.55, -H / 2 + 1.55]) {
      const sideBand = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.024, D * 0.56), darkMat)
      sideBand.position.set(x, y, 0)
      phone.add(sideBand)
    }
  }

  /* ---------- front ---------- */
  const zF = D / 2 - 0.018
  const glass = new THREE.Mesh(slab(W - 0.1, H - 0.1, R - 0.05, 0.065, 0.022, 4), blackGlassMat)
  glass.position.z = zF
  phone.add(glass)

  const zTop = zF + 0.0325 + 0.004
  const screen = new THREE.Mesh(shapeGeo(W - 0.22, H - 0.22, R - 0.11), screenMat)
  screen.position.z = zTop
  phone.add(screen)

  const sheen = new THREE.Mesh(shapeGeo(W - 0.22, H - 0.22, R - 0.11), sheenMat)
  sheen.position.z = zTop + 0.003
  sheen.renderOrder = 2
  phone.add(sheen)

  const cover = new THREE.Mesh(shapeGeo(W - 0.1, H - 0.1, R - 0.05), coverGlassMat)
  cover.position.z = zTop + 0.006
  cover.renderOrder = 3
  phone.add(cover)

  /* ---------- back ---------- */
  const back = new THREE.Group()
  back.rotation.y = Math.PI
  back.position.z = -(D / 2 - 0.018)
  phone.add(back)

  back.add(new THREE.Mesh(shapeGeo(W - 0.1, H - 0.1, R - 0.05), backMat))

  // Rounded-rectangle rear glass panel
  const panelW = W - 0.44
  const panelH = H - 5.25
  const panelCenterY = -(H - panelH) / 2 + 0.24
  const gpGeo = slab(panelW, panelH, 0.88, 0.018, 0.006, 4)
  gpGeo.translate(0, 0, 0.009)
  const gp = new THREE.Mesh(gpGeo, backGlassMat)
  gp.position.set(0, panelCenterY, 0.002)
  back.add(gp)

  // Apple logo centered inside the rear glass panel
  const appleLogo = createAppleLogoMesh(appleLogoMat, 1.65)
  appleLogo.position.set(0, panelCenterY, 0.022)
  back.add(appleLogo)

  // Camera plateau with balanced outer margin on top and both sides
  const barW = W - 0.56, barH = 4.38
  const barY = (H - 0.1) / 2 - 0.34 - barH / 2
  const plateauGeo = slab(barW, barH, 0.72, 0.26, 0.08, 8)
  plateauGeo.translate(0, 0, 0.13)
  const plateau = new THREE.Mesh(plateauGeo, frameMat)
  plateau.position.y = barY
  back.add(plateau)

  const lensGroup = new THREE.Group()
  lensGroup.position.set(0, barY, 0.26 + 0.003)
  back.add(lensGroup)

  const makeLens = (x, y, isMain = false) => {
    const g = new THREE.Group()
    g.position.set(x, y, 0)
    const cyl = (r1, r2, h, mat, z) => {
      const m = new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, 96), mat)
      m.rotation.x = Math.PI / 2
      m.position.z = z
      return m
    }
    g.add(cyl(0.76, 0.80, 0.045, lensRingMat, 0.022))
    g.add(cyl(0.69, 0.72, 0.14, lensRingMat, 0.09))
    g.add(cyl(0.60, 0.60, 0.11, darkMat, 0.095))
    const ringTop = new THREE.Mesh(new THREE.TorusGeometry(0.65, 0.017, 16, 96), lensRingMat)
    ringTop.position.z = 0.16
    g.add(ringTop)

    const coat = new THREE.Mesh(
      new THREE.CircleGeometry(0.632, 64),
      isMain ? lensCoatMainMat : lensCoatSubMat
    )
    coat.position.z = 0.162
    g.add(coat)

    return g
  }

  // Wider spacing between lenses so they repel each other cleanly
  lensGroup.add(
    makeLens(-2.06, 1.0, false),
    makeLens(-2.06, -1.0, false),
    makeLens(-0.60, 0.0, true)
  )

  const disc = (r, mat, x, y, z, h = 0.03) => {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 48), mat)
    m.rotation.x = Math.PI / 2
    m.position.set(x, y, z)
    return m
  }
  lensGroup.add(
    disc(0.30, lensRingMat, 2.34, 1.06, 0.015),
    disc(0.23, flashMat, 2.34, 1.06, 0.032),
    disc(0.052, darkMat, 2.34, 0.02, 0.016),
    disc(0.34, lensRingMat, 2.34, -1.00, 0.015),
    disc(0.27, darkMat, 2.34, -1.00, 0.032)
  )

  /* ---------- low-profile realistic side buttons & Camera Control ---------- */
  const btn = (x, y, h, protrude = 0.045, mat = buttonMat) => {
    const totalDepth = 0.14
    const m = new THREE.Mesh(slab(0.16, h, 0.075, totalDepth, 0.022, 3), mat)
    m.rotation.y = Math.PI / 2
    const sign = x < 0 ? -1 : 1
    m.position.set(x + sign * (protrude - totalDepth / 2), y, 0)
    return m
  }
  const left = -W / 2, right = W / 2
  phone.add(
    btn(left, H / 2 - 2.75, 0.85, 0.042),
    btn(left, H / 2 - 4.25, 1.28, 0.045),
    btn(left, H / 2 - 5.90, 1.28, 0.045),
    btn(right, H / 2 - 4.90, 1.95, 0.045),
    btn(right, -H / 2 + 4.55, 1.25, 0.012, appleLogoMat)
  )

  /* ---------- bottom edge: flush USB-C port & speaker grilles ---------- */
  const port = new THREE.Mesh(slab(0.98, 0.02, 0.01, 0.30, 0.004, 2), darkMat)
  port.rotation.x = Math.PI / 2
  port.position.set(0, -H / 2 + 0.012, 0)
  phone.add(port)

  const holes = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.042, 0.042, 0.02, 10), darkMat, 22)
  const m4 = new THREE.Matrix4()
  let i = 0
  for (const side of [-1, 1]) {
    for (let k = 0; k < 11; k++) {
      m4.setPosition(side * (1.18 + k * 0.2), -H / 2 + 0.012, 0)
      holes.setMatrixAt(i++, m4)
    }
  }
  phone.add(holes)

  phone.scale.setScalar(1 / H)

  root.userData.updateClock = (now) => screenTex.userData.updateClock?.(now)

  return root
}

export async function loadPhoneGLB(url) {
  const { GLTFLoader } = await import('three/examples/jsm/loaders/GLTFLoader.js')
  const gltf = await new GLTFLoader().loadAsync(url)
  const holder = new THREE.Group()
  holder.add(gltf.scene)
  let box = new THREE.Box3().setFromObject(holder)
  gltf.scene.scale.multiplyScalar(1 / (box.getSize(new THREE.Vector3()).y || 1))
  box = new THREE.Box3().setFromObject(holder)
  gltf.scene.position.sub(box.getCenter(new THREE.Vector3()))
  return holder
}

export function disposeObject(obj) {
  const textures = new Set()
  obj.traverse((o) => {
    if (o.geometry) o.geometry.dispose()
    const mats = Array.isArray(o.material) ? o.material : o.material ? [o.material] : []
    for (const m of mats) {
      for (const v of Object.values(m)) if (v && v.isTexture) textures.add(v)
      m.dispose()
    }
  })
  textures.forEach((t) => t.dispose())
}