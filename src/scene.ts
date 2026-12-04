import {
  BufferGeometry, Float32BufferAttribute, Group, Mesh, PerspectiveCamera,
  Scene, ShaderMaterial, Vector3, WebGLRenderer,
} from 'three'

const turn = Math.PI * 2

function center(angle: number) {
  const radius = 1.47 + 0.25 * Math.cos(2 * angle + 0.45) + 0.12 * Math.sin(3 * angle)
  return new Vector3(
    radius * Math.cos(angle),
    radius * Math.sin(angle) * 0.94,
    0.47 * Math.sin(2 * angle - 0.55) + 0.18 * Math.cos(3 * angle),
  )
}

function createGeometry(compact: boolean) {
  const ribs = compact ? 52 : 72
  const length = ribs * (5)
  const sides = compact ? 22 : 32
  const positions: number[] = []
  const indices: number[] = []
  const depth = new Vector3(0, 0, 1)

  // Build the tube as a closed mesh so the lighting stays continuous at the seam.
  for (let i = 0; i < length; i++) {
    const angle = i / length * turn
    const point = center(angle)
    const tangent = center(angle + 0.001).sub(center(angle - 0.001)).normalize()
    const outward = tangent.clone().cross(depth).normalize()
    const binormal = outward.clone().cross(tangent).normalize()
    const twist = angle - 0.3 + 0.45 * Math.sin(2 * angle)
    const width = 0.42 + 0.13 * Math.cos(angle + 0.8) + 0.09 * Math.sin(3 * angle - 0.9)

    for (let j = 0; j < sides; j++) {
      const side = j / sides * turn
      const groove = 0.032 * Math.cos(ribs * angle + 1.75 * Math.sin(side + angle))
      const x = (width + groove) * Math.cos(side)
      const y = (0.39 + groove) * Math.sin(side)
      const vertex = point.clone()
        .addScaledVector(outward, x * Math.cos(twist) - y * Math.sin(twist))
        .addScaledVector(binormal, x * Math.sin(twist) + y * Math.cos(twist))
      positions.push(vertex.x, vertex.y, vertex.z)

      const a = i * sides + j
      const b = i * sides + (j + 1) % sides
      const c = ((i + 1) % length) * sides + j
      const d = ((i + 1) % length) * sides + (j + 1) % sides
      indices.push(a, c, b, b, c, d)
    }
  }

  const geometry = new BufferGeometry()
  geometry.setAttribute('position', new Float32BufferAttribute(positions, 3))
  geometry.setIndex(indices)
  geometry.computeVertexNormals()
  return geometry
}

export function mountScene(host: HTMLElement): () => void {
  const media = window.matchMedia('(prefers-reduced-motion: reduce)')
  const compact = window.matchMedia('(pointer: coarse)').matches
  const canvas = document.createElement('canvas')
  const options = { alpha: true, antialias: !compact, powerPreference: 'low-power' } as const
  const context = canvas.getContext('webgl2', options)
  if (!context || !(context instanceof WebGL2RenderingContext)) {
    host.classList.add('scene-unavailable')
    return () => host.classList.remove('scene-unavailable')
  }

  let renderer: WebGLRenderer
  try {
    renderer = new WebGLRenderer({ ...options, canvas, context })
  } catch {
    return () => {}
  }

  const scene = new Scene()
  const camera = new PerspectiveCamera(34, 1, 0.1, 40)
  const geometry = createGeometry(compact)
  const material = new ShaderMaterial({
    vertexShader: `
      varying vec3 viewPosition;
      varying vec3 surfaceNormal;
      void main() {
        vec4 view = modelViewMatrix * vec4(position, 1.0);
        viewPosition = view.xyz;
        surfaceNormal = normalize(normalMatrix * normal);
        gl_Position = projectionMatrix * view;
      }
    `,
    fragmentShader: `
      varying vec3 viewPosition;
      varying vec3 surfaceNormal;
      void main() {
        vec3 normal = normalize(surfaceNormal);
        vec3 eye = normalize(-viewPosition);
        vec3 reflection = reflect(-eye, normal);
        float key = max(0.0, dot(reflection, normalize(vec3(-0.7, 1.0, 0.65))));
        float fill = max(0.0, dot(reflection, normalize(vec3(0.8, -0.65, 0.2))));
        float edge = pow(1.0 - max(0.0, dot(normal, eye)), 3.5);
        float diffuse = max(0.0, dot(normal, normalize(vec3(0.45, 1.0, 0.6))));
        float strip = smoothstep(0.68, 0.86, reflection.y) * smoothstep(-0.78, -0.26, reflection.x);
        vec3 color = vec3(0.010, 0.021, 0.002);
        color += vec3(0.20, 0.42, 0.018) * (0.36 * diffuse + 0.76 * pow(key, 3.0));
        color += vec3(0.51, 0.70, 0.09) * (0.82 * pow(fill, 11.0) + 0.73 * strip);
        color += vec3(0.84, 0.96, 0.42) * (0.85 * pow(key, 30.0) + 0.16 * edge);
        gl_FragColor = vec4(color, 1.0);
        #include <colorspace_fragment>
      }
    `,
  })
  const sculpture = new Group()
  sculpture.rotation.set(0.2, -0.22, -0.44)
  sculpture.add(new Mesh(geometry, material))
  scene.add(sculpture)

  canvas.setAttribute('aria-hidden', 'true')
  canvas.style.cssText = 'width:100%;height:100%;display:block;position:absolute;inset:0;pointer-events:none'
  host.append(canvas)

  let frame = 0
  let lastTime = 0
  let elapsed = 0
  let visible = false
  let lost = false
  let pointerX = 0
  let pointerY = 0
  let density = Math.min(window.devicePixelRatio || 1, compact ? 1.15 : 1.4)
  let slowFrames = 0

  function draw(time: number) {
    frame = 0
    const delta = lastTime ? Math.min(time - lastTime, 64) : 0
    lastTime = time
    if (!media.matches) {
      elapsed += delta / 1000
      const ease = 1 - Math.exp(-delta / 150)
      sculpture.rotation.x += (0.2 + pointerY * 0.26 + Math.sin(elapsed * 0.65) * 0.13 - sculpture.rotation.x) * ease
      sculpture.rotation.y += (-0.22 + pointerX * 0.42 + Math.sin(elapsed * 0.48) * 0.21 - sculpture.rotation.y) * ease
      sculpture.rotation.z = -0.44 + Math.sin(elapsed * 0.35) * 0.10
      slowFrames = delta > 25 ? slowFrames + 1 : Math.max(0, slowFrames - 1)
      if (slowFrames > 12 && density > 0.72) {
        density = Math.max(0.72, density - 0.20)
        slowFrames = 0
        resize()
      }
    } else {
      sculpture.rotation.set(0.2, -0.22, -0.44)
    }
    renderer.render(scene, camera)
    host.classList.add('scene-ready')
    if (!media.matches) schedule()
  }

  function schedule() {
    if (!frame && visible && !lost && !document.hidden) frame = requestAnimationFrame(draw)
  }

  function pause() {
    cancelAnimationFrame(frame)
    frame = 0
    lastTime = 0
  }

  function resize() {
    const width = host.clientWidth
    const height = host.clientHeight
    if (!width || !height) return
    camera.aspect = width / height
    camera.position.z = 7.7 / Math.min(1, camera.aspect)
    camera.updateProjectionMatrix()
    renderer.setPixelRatio(density)
    renderer.setSize(width, height, false)
    schedule()
  }

  function handlePointer(event: PointerEvent) {
    if (event.pointerType === 'touch' && !event.buttons) return
    const bounds = host.getBoundingClientRect()
    if (!bounds.width || !bounds.height) return
    pointerX = (event.clientX - bounds.left) / bounds.width * 2 - 1
    pointerY = (event.clientY - bounds.top) / bounds.height * 2 - 1
  }

  function resetPointer() {
    pointerX = 0
    pointerY = 0
  }

  function visibilityChanged() {
    if (document.hidden) pause()
    else schedule()
  }

  function contextLost(event: Event) {
    event.preventDefault()
    lost = true
    host.classList.remove('scene-ready')
    pause()
  }

  function contextRestored() {
    lost = false
    schedule()
  }

  const resizeObserver = new ResizeObserver(resize)
  const intersectionObserver = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    if (visible) schedule()
    else pause()
  })
  resizeObserver.observe(host)
  intersectionObserver.observe(host)
  host.addEventListener('pointermove', handlePointer, { passive: true })
  host.addEventListener('pointerleave', resetPointer)
  host.addEventListener('pointerup', resetPointer)
  host.addEventListener('pointercancel', resetPointer)
  canvas.addEventListener('webglcontextlost', contextLost)
  canvas.addEventListener('webglcontextrestored', contextRestored)
  document.addEventListener('visibilitychange', visibilityChanged)
  media.addEventListener('change', schedule)
  resize()

  return () => {
    pause()
    resizeObserver.disconnect()
    intersectionObserver.disconnect()
    host.removeEventListener('pointermove', handlePointer)
    host.removeEventListener('pointerleave', resetPointer)
    host.removeEventListener('pointerup', resetPointer)
    host.removeEventListener('pointercancel', resetPointer)
    canvas.removeEventListener('webglcontextlost', contextLost)
    canvas.removeEventListener('webglcontextrestored', contextRestored)
    document.removeEventListener('visibilitychange', visibilityChanged)
    media.removeEventListener('change', schedule)
    geometry.dispose()
    material.dispose()
    renderer.dispose()
    renderer.forceContextLoss()
    canvas.remove()
    host.classList.remove('scene-ready')
  }
}


