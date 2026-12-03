import * as THREE from 'three'

export function makeStudioEnvironment(renderer) {
  const scene = new THREE.Scene()
  const geos = []
  const mats = []
  const add = (geo, mat, pos, look = true) => {
    const m = new THREE.Mesh(geo, mat)
    m.position.set(...pos)
    if (look) m.lookAt(0, 0, 0)
    scene.add(m)
    geos.push(geo)
    mats.push(mat)
  }
  add(
    new THREE.SphereGeometry(12, 32, 16),
    new THREE.MeshBasicMaterial({ color: 0x352922, side: THREE.BackSide }),
    [0, 0, 0],
    false
  )
  const panel = (w, h, pos, intensity, color = 0xffffff) =>
    add(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({
        color: new THREE.Color(color).multiplyScalar(intensity),
        side: THREE.DoubleSide,
      }),
      pos
    )

  panel(7, 3, [0, 7, 4], 8)
  panel(1.6, 9, [-7.5, 1, 3], 6.5)
  panel(1.6, 9, [7.5, 1, 2], 5.5, 0xffd2b3)
  panel(12, 2, [0, -6, 5], 2.0)
  panel(3, 7, [0, 2, -9], 5.2, 0xe89b66)
  panel(2.5, 2.5, [4, 4, 7], 3.6)

  const pm = new THREE.PMREMGenerator(renderer)
  const tex = pm.fromScene(scene, 0.015).texture
  pm.dispose()
  geos.forEach((g) => g.dispose())
  mats.forEach((m) => m.dispose())
  return tex
}