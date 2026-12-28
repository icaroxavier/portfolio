import {
  AmbientLight,
  OrthographicCamera,
  Scene,
  Vector3,
  WebGLRenderer,
  type Mesh,
  type MeshStandardMaterial,
} from 'three'
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'

const TARGET = new Vector3(-0.5, 1.75, 0)
const ANGLE = 0.2 * Math.PI
const RADIUS = 20
const HALF = 4.6 // half height of the view, in world units
const TURN_MS = 2600

/** Draws the dog in `el`. Renders only when something moves. */
export async function mountDog(el: HTMLElement, cancelled: () => boolean) {
  const gltf = await new GLTFLoader().loadAsync('/dog.glb')
  if (cancelled()) return () => {}

  const renderer = new WebGLRenderer({ antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  const scene = new Scene()
  scene.add(gltf.scene, new AmbientLight(0xffffff, Math.PI))
  const camera = new OrthographicCamera(-HALF, HALF, HALF, -HALF, 0.01, 200)
  const place = (angle: number) => {
    camera.position.set(RADIUS * Math.sin(angle), TARGET.y + 8, RADIUS * Math.cos(angle))
    camera.lookAt(TARGET)
  }
  place(ANGLE)

  const render = () => renderer.render(scene, camera)
  const resize = () => {
    const { clientWidth: w, clientHeight: h } = el
    if (!w || !h) return
    renderer.setSize(w, h)
    camera.left = (-HALF * w) / h
    camera.right = (HALF * w) / h
    camera.updateProjectionMatrix()
    render()
  }
  el.appendChild(renderer.domElement)
  resize()
  const observer = new ResizeObserver(resize)
  observer.observe(el)

  const controls = new OrbitControls(camera, renderer.domElement)
  // The constructor aims the camera at the origin; aim it back at the dog.
  controls.target.copy(TARGET)
  controls.update()
  render()
  controls.enableZoom = false
  controls.enablePan = false
  controls.minPolarAngle = controls.maxPolarAngle = controls.getPolarAngle()
  controls.addEventListener('change', render)
  // Horizontal drags turn the dog, vertical ones still scroll the page.
  renderer.domElement.style.touchAction = 'pan-y'

  // One turn to show it is 3D, then it rests until someone drags it.
  let frame = 0
  const stop = () => cancelAnimationFrame(frame)
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const begin = performance.now()
    const tick = (now: number) => {
      const t = Math.min(Math.max(now - begin, 0) / TURN_MS, 1)
      const eased = t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2
      place(ANGLE + eased * 2 * Math.PI)
      render()
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
  }
  controls.addEventListener('start', stop)

  return () => {
    stop()
    observer.disconnect()
    controls.dispose()
    scene.traverse((o) => {
      const mesh = o as Mesh
      if (!mesh.isMesh) return
      mesh.geometry.dispose()
      const material = mesh.material as MeshStandardMaterial
      material.map?.dispose()
      material.dispose()
    })
    renderer.dispose()
    renderer.domElement.remove()
  }
}
