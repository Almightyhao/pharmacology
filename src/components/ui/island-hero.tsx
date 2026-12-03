"use client"

import * as React from "react"
import * as THREE from "three"
import { Anchor, ArrowRight, Moon, Plus, RotateCcw, Sailboat, Sun, Sunset, X } from "lucide-react"
import { cn } from "@/lib/utils"
import {
  buildArchipelago,
  buildAirship,
  LIGHTING,
  type BuiltArchipelago,
  type IslandKind,
  type LightingMode,
} from "./island-scene"

/* -------------------------------------------------------------------------- */
/*  IslandHero — interactive 3D archipelago hero.                             */
/*                                                                            */
/*  Architecture adapted from the 21st.dev RealEstate3DHero component         */
/*  (orbit camera, projected hotspots, focus transitions, lighting presets),  */
/*  with these fixes:                                                         */
/*   • the WebGL scene is created once — hover / selection live in refs, so   */
/*     the scene is never torn down and rebuilt on interaction;              */
/*   • hotspot pins are positioned by writing to DOM refs each frame instead  */
/*     of setState, so React does not re-render 60×/s;                        */
/*   • camera orbits around a moving target (the original lost its look-at    */
/*     offset after a focus transition);                                      */
/*   • geometries and materials are disposed; rendering pauses off-screen;    */
/*   • touch drag works, wheel zoom only when the hero is focused, and        */
/*     prefers-reduced-motion disables auto-rotation.                         */
/* -------------------------------------------------------------------------- */

export interface IslandSpot {
  id: string
  kind: IslandKind
  num: string
  label: string
  labelEn: string
  summary: string
  /** id of the page section this island links to */
  section: string
  position: [number, number, number]
  radius: number
}

/** sail = 報考（飛船還在雲海上航行）；docked = 已錄取（飛船停靠招生港） */
export type VoyageMode = "sail" | "docked"

export interface IslandHeroProps {
  islands: IslandSpot[]
  /** journey state: the airship cruising or moored at the port island */
  mode?: VoyageMode
  onModeChange?: (m: VoyageMode) => void
  initialLighting?: LightingMode
  autoRotate?: boolean
  /** shown if WebGL is unavailable */
  fallbackImage?: string
  onNavigate?: (sectionId: string) => void
  /** giant faint word behind the islands */
  wordmark?: string
  /** overlay content (headline etc.) */
  children?: React.ReactNode
  className?: string
}

const FOV = 34
const tanHalf = Math.tan(((FOV / 2) * Math.PI) / 180)
/** half-width (world units) the overview must show: ring radius + island + pin labels */
const RING_HALF_WIDTH = 10.6

/**
 * Camera distance that fits the whole ring horizontally for this viewport.
 * Wide screens are limited by height (27), portrait phones by width.
 */
const overviewRadius = (aspect: number) => Math.max(27, RING_HALF_WIDTH / (tanHalf * aspect))
/** focus distance: keep the focused island (≈ 2.6 wide incl. label) inside narrow screens */
const focusRadius = (aspect: number, home: boolean) => Math.max(home ? 13 : 10.5, (home ? 3.4 : 2.4) / (tanHalf * aspect))

const OVERVIEW = { radius: 26, phi: 1.02, theta: 0.65, target: new THREE.Vector3(0, 0.2, 0) }

const BG: Record<LightingMode, string> = {
  day: "radial-gradient(120% 90% at 60% 30%, #f7f9fb 0%, #e8edf2 55%, #dbe4ec 100%)",
  sunset: "radial-gradient(120% 90% at 70% 25%, #ffe2c8 0%, #f3b996 50%, #d98b74 100%)",
  night: "radial-gradient(120% 90% at 60% 20%, #24345a 0%, #141f37 55%, #0b1222 100%)",
}

const WASH: Record<LightingMode, string> = {
  day: "radial-gradient(70% 55% at 12% 88%, rgba(238,241,244,.92) 0%, rgba(238,241,244,.55) 45%, transparent 75%)",
  sunset: "radial-gradient(70% 55% at 12% 88%, rgba(246,205,178,.9) 0%, rgba(246,205,178,.5) 45%, transparent 75%)",
  night: "radial-gradient(70% 55% at 12% 88%, rgba(14,20,36,.9) 0%, rgba(14,20,36,.5) 45%, transparent 75%)",
}

const L0Mode = (m: VoyageMode) => m

export function IslandHero({
  islands,
  initialLighting = "day",
  autoRotate = true,
  fallbackImage,
  onNavigate,
  wordmark = "islands",
  mode = "docked",
  onModeChange,
  children,
  className,
}: IslandHeroProps) {
  const wrapRef = React.useRef<HTMLDivElement>(null)
  const canvasRef = React.useRef<HTMLCanvasElement>(null)
  const pinRefs = React.useRef<Record<string, HTMLButtonElement | null>>({})

  const [selected, setSelected] = React.useState<IslandSpot | null>(null)
  const [lighting, setLighting] = React.useState<LightingMode>(initialLighting)
  const [dragging, setDragging] = React.useState(false)
  const [webglFailed, setWebglFailed] = React.useState(false)
  const [ready, setReady] = React.useState(false)

  // mutable state the render loop reads (never triggers a rebuild)
  const live = React.useRef({
    hovered: false,
    selectedId: null as string | null,
    mode: mode as VoyageMode,
    target: OVERVIEW.target.clone(),
    goalTarget: OVERVIEW.target.clone(),
    sph: new THREE.Spherical(OVERVIEW.radius, OVERVIEW.phi, OVERVIEW.theta),
    goal: new THREE.Spherical(OVERVIEW.radius, OVERVIEW.phi, OVERVIEW.theta),
    built: null as BuiltArchipelago | null,
    renderer: null as THREE.WebGLRenderer | null,
    scene: null as THREE.Scene | null,
    lastInteraction: 0,
  })

  live.current.mode = mode
  const islandsRef = React.useRef(islands)
  /** overview look-at point: the archipelago centre, or (at sea) pulled toward the port */
  const overviewTarget = React.useCallback((m: VoyageMode, out: THREE.Vector3) => {
    const port = islandsRef.current.find((d) => d.kind === "port")
    out.copy(OVERVIEW.target)
    if (port) {
      const k = m === "sail" ? 0.62 : 0.3
      out.set(port.position[0] * k, m === "sail" ? 0.6 : 0, port.position[2] * k)
    }
    return out
  }, [])
  islandsRef.current = islands

  /* ------------------------------ scene setup ----------------------------- */
  React.useEffect(() => {
    const canvas = canvasRef.current
    const wrap = wrapRef.current
    if (!canvas || !wrap) return

    let renderer: THREE.WebGLRenderer
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "high-performance" })
    } catch {
      setWebglFailed(true)
      return
    }
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75))
    renderer.setSize(wrap.clientWidth, wrap.clientHeight, false)
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFShadowMap
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.outputColorSpace = THREE.SRGBColorSpace

    const scene = new THREE.Scene()
    scene.fog = new THREE.Fog(0xe6ebf0, 30, 62)
    const camera = new THREE.PerspectiveCamera(FOV, wrap.clientWidth / wrap.clientHeight, 0.1, 120)

    const built = buildArchipelago(islandsRef.current)
    scene.add(built.root)
    const { ambient, hemi, sun, rim } = built.lights
    scene.add(ambient, hemi, sun, rim)

    /* ----------------------- voyage: airship + route ----------------------- */
    const portDef = islandsRef.current.find((d) => d.kind === "port")
    const portIsl = built.islands.find((i) => i.kind === "port")
    const ship = buildAirship()
    ship.group.scale.setScalar(1.25)
    scene.add(ship.group)
    const outward = new THREE.Vector3(...(portDef?.position ?? [0, 0, 10])).setY(0).normalize()
    const side = new THREE.Vector3(outward.z, 0, -outward.x)
    const portPos = new THREE.Vector3(...(portDef?.position ?? [0, 0, 10]))
    const loopC = portPos.clone().add(outward.clone().multiplyScalar(4.4)).add(new THREE.Vector3(0, 1.3, 0))
    const LOOP_R = 1.9
    const loopAt = (a: number, out: THREE.Vector3) =>
      out
        .copy(loopC)
        .addScaledVector(side, Math.cos(a) * LOOP_R)
        .addScaledVector(outward, Math.sin(a) * LOOP_R * 0.75)
        .setY(loopC.y + Math.sin(a * 2) * 0.18)
    const dockLocal = new THREE.Vector3(0, 2.15, 0.85) // beside the mast top, on the pier side
    const dockW = new THREE.Vector3()
    const mastW = new THREE.Vector3()
    // dashed route from the cruising loop to the port
    const routeCurve = new THREE.CatmullRomCurve3([
      loopC.clone().addScaledVector(outward, -LOOP_R * 0.75),
      loopC.clone().lerp(portPos, 0.5).setY(loopC.y + 0.9),
      portPos.clone().add(new THREE.Vector3(0, 2.1, 0)).addScaledVector(outward, 0.9),
    ])
    const routeGeo = new THREE.BufferGeometry().setFromPoints(routeCurve.getPoints(48))
    const routeMat = new THREE.LineDashedMaterial({ color: 0xe5533d, dashSize: 0.25, gapSize: 0.18, transparent: true, opacity: 0.85 })
    const route = new THREE.Line(routeGeo, routeMat)
    route.computeLineDistances()
    scene.add(route)
    const voyage = { s: L0Mode(mode) === "docked" ? 1 : 0, a: 0, yaw: 0, dim: L0Mode(mode) === "sail" ? 1 : 0, prev: new THREE.Vector3(), first: true }

    // islands other than the port get their own materials so they can fade into the
    // mist while the airship is still at sea
    const dimmables: { m: THREE.MeshStandardMaterial; c: THREE.Color; e: THREE.Color }[] = []
    built.islands.forEach((isl) => {
      if (isl.kind === "port") return
      const map = new Map<THREE.Material, THREE.MeshStandardMaterial>()
      isl.group.traverse((o) => {
        const mm = o as THREE.Mesh
        const src = mm.material as THREE.MeshStandardMaterial | undefined
        if (!mm.isMesh || !src || !(src as THREE.MeshStandardMaterial).isMeshStandardMaterial) return
        let c = map.get(src)
        if (!c) {
          c = src.clone()
          map.set(src, c)
          dimmables.push({ m: c, c: src.color.clone(), e: src.emissive.clone() })
        }
        mm.material = c
      })
    })

    const L = live.current
    overviewTarget(L.mode, L.goalTarget)
    L.target.copy(L.goalTarget)
    L.built = built
    L.renderer = renderer
    L.scene = scene

    // phones: pull the camera back so the whole ring fits
    // Frame the archipelago away from the headline: up-right on wide
    // screens, up on phones. setViewOffset shifts the image, not the camera.
    const fit = () => {
      const w = wrap.clientWidth
      const h = wrap.clientHeight
      const aspect = w / h
      const r = overviewRadius(aspect)
      const fog = scene.fog as THREE.Fog
      fog.near = r * 1.1
      fog.far = r * 2.4
      if (!L.selectedId) L.goal.radius = r
      return r
    }
    // Frame the archipelago away from the headline (overview: up-right on
    // wide screens, up on phones) and away from the detail card (focus:
    // shifted left). setViewOffset slides the image, not the camera.
    const offsetGoal = () => {
      const w = wrap.clientWidth
      const h = wrap.clientHeight
      const wide = w / h > 1.2
      if (L.selectedId) return wide ? [w * (w >= 1280 ? 0.16 : 0.1), h * 0.04] : [0, h * 0.18]
      return wide ? [-w * (w >= 1280 ? 0.05 : 0.07), h * 0.02] : [0, h * 0.12]
    }
    const off = { x: 0, y: 0 }
    {
      const [gx, gy] = offsetGoal()
      off.x = gx
      off.y = gy
    }
    L.sph.radius = fit() + 8 // start a little further out, then glide in

    /* ---------------------------- pointer orbit --------------------------- */
    let down = false
    let px = 0
    let py = 0
    let moved = 0
    const onDown = (e: PointerEvent) => {
      if ((e.target as HTMLElement).closest("button,a")) return
      down = true
      moved = 0
      px = e.clientX
      py = e.clientY
      L.lastInteraction = performance.now()
    }
    const onMove = (e: PointerEvent) => {
      if (!down) return
      const dx = e.clientX - px
      const dy = e.clientY - py
      px = e.clientX
      py = e.clientY
      moved += Math.abs(dx) + Math.abs(dy)
      if (moved > 4) setDragging(true)
      L.goal.theta -= dx * 0.006
      L.goal.phi = THREE.MathUtils.clamp(L.goal.phi - dy * 0.005, 0.45, 1.38)
      L.lastInteraction = performance.now()
    }
    const onUp = () => {
      down = false
      setDragging(false)
    }
    const onWheel = (e: WheelEvent) => {
      // only zoom when the user is clearly interacting with the map,
      // otherwise let the page scroll normally
      if (!e.ctrlKey && !L.hovered) return
      if (!e.ctrlKey && performance.now() - L.lastInteraction > 2500) return
      e.preventDefault()
      L.goal.radius = THREE.MathUtils.clamp(L.goal.radius + e.deltaY * 0.01, 6, 90)
      L.lastInteraction = performance.now()
    }
    wrap.addEventListener("pointerdown", onDown)
    window.addEventListener("pointermove", onMove)
    window.addEventListener("pointerup", onUp)
    window.addEventListener("pointercancel", onUp)
    wrap.addEventListener("wheel", onWheel, { passive: false })

    /* ------------------------------ visibility ---------------------------- */
    let visible = true
    const io = new IntersectionObserver(([en]) => (visible = en.isIntersecting), { threshold: 0.01 })
    io.observe(wrap)

    const ro = new ResizeObserver(() => {
      const w = wrap.clientWidth
      const h = wrap.clientHeight
      camera.aspect = w / h
      renderer.setSize(w, h, false)
      fit()
    })
    ro.observe(wrap)

    /* -------------------------------- loop -------------------------------- */
    const tmp = new THREE.Vector3()
    const tmpA = new THREE.Vector3()
    const tmpB = new THREE.Vector3()
    const tmpC = new THREE.Vector3()
    const tmpD = new THREE.Vector3()
    const proj = new THREE.Vector3()
    let last = performance.now()
    let raf = 0
    let firstFrame = true

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop)
      if (!visible) {
        last = now
        return
      }
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      const t = now / 1000

      // idle auto-rotate
      const idle = now - L.lastInteraction > 3000
      if (autoRotate && !reduceMotion && !down && !L.selectedId && !L.hovered && idle) {
        L.goal.theta += dt * 0.06
      }

      // ease camera toward goal
      const k = 1 - Math.pow(0.0015, dt)
      L.sph.radius += (L.goal.radius - L.sph.radius) * k
      L.sph.phi += (L.goal.phi - L.sph.phi) * k
      L.sph.theta += (L.goal.theta - L.sph.theta) * k
      L.target.lerp(L.goalTarget, k)
      const [gx, gy] = offsetGoal()
      off.x += (gx - off.x) * k
      off.y += (gy - off.y) * k
      const vw = wrap.clientWidth
      const vh = wrap.clientHeight
      camera.setViewOffset(vw, vh, off.x, off.y, vw, vh)
      camera.updateProjectionMatrix()
      tmp.setFromSpherical(L.sph).add(L.target)
      camera.position.copy(tmp)
      camera.lookAt(L.target)

      // island bobbing + small animations
      if (!reduceMotion) {
        built.islands.forEach((isl) => {
          isl.group.position.y = isl.baseY + Math.sin(t * 0.8 + isl.phase) * 0.08
          isl.group.rotation.y = isl.baseRotY + Math.sin(t * 0.25 + isl.phase) * 0.03
        })
        built.clouds.forEach((c, i) => (c.rotation.y += dt * (0.02 + i * 0.004)))
        if (built.helix) built.helix.rotation.y += dt * 0.6
        if (built.turbine) built.turbine.rotation.z -= dt * 1.6
        const mp = built.motes.geometry.attributes.position as THREE.BufferAttribute
        for (let i = 0; i < mp.count; i++) {
          let y = mp.getY(i) + dt * 0.18
          if (y > 5) y = -3
          mp.setY(i, y)
        }
        mp.needsUpdate = true
      }

      /* --------------------------- voyage animation -------------------------- */
      {
        const target = L.mode === "docked" ? 1 : 0
        const v = voyage
        v.s += (target - v.s) * (1 - Math.pow(0.25, dt)) // ~3 s glide
        if (Math.abs(target - v.s) < 0.002) v.s = target
        v.a += dt * (reduceMotion ? 0 : 0.32)
        const p0 = loopAt(v.a, tmpA)
        if (portIsl) {
          dockW.copy(dockLocal).applyMatrix4(portIsl.group.matrixWorld)
          mastW.set(0, 2.15, 0).applyMatrix4(portIsl.group.matrixWorld)
        }
        // quadratic bezier from the cruising loop to the mooring point
        const ctrl = tmpB.copy(p0).lerp(dockW, 0.5)
        ctrl.y += 1.8
        const t = v.s * v.s * (3 - 2 * v.s)
        const pos = tmpC
          .copy(p0)
          .multiplyScalar((1 - t) * (1 - t))
          .addScaledVector(ctrl, 2 * (1 - t) * t)
          .addScaledVector(dockW, t * t)
        if (!reduceMotion && t > 0.98) pos.y += Math.sin(now / 900) * 0.04
        ship.group.position.copy(pos)
        // heading: follow the direction of travel, then turn the nose to the mast
        let desired = v.yaw
        const d = tmpD.copy(pos).sub(v.prev)
        if (t > 0.97) desired = Math.atan2(mastW.x - pos.x, mastW.z - pos.z) + Math.PI / 2
        else if (d.lengthSq() > 1e-7) desired = Math.atan2(d.x, d.z)
        if (v.first) {
          v.yaw = desired
          v.first = false
        }
        let diff = desired - v.yaw
        diff = Math.atan2(Math.sin(diff), Math.cos(diff))
        v.yaw += diff * Math.min(1, dt * 3)
        ship.group.rotation.set(0, v.yaw, Math.sin(now / 1300) * 0.04 * (1 - t))
        v.prev.copy(pos)
        ship.prop.rotation.z += dt * (t > 0.98 ? 1.5 : 14)
        routeMat.opacity = 0.85 * (1 - t)
        route.visible = routeMat.opacity > 0.02
        // fade the not-yet-reached islands into the mist while at sea
        const dimTarget = L.mode === "sail" ? 1 : 0
        v.dim += (dimTarget - v.dim) * (1 - Math.pow(0.2, dt))
        const fogC = (scene.fog as THREE.Fog).color
        dimmables.forEach((x) => {
          x.m.color.copy(x.c).lerp(fogC, v.dim * 0.55)
          x.m.emissive.copy(x.e).multiplyScalar(1 - v.dim * 0.6)
        })
      }

      renderer.render(scene, camera)
      if (firstFrame) {
        firstFrame = false
        setReady(true)
      }

      // project pins (DOM writes, no React state)
      const w = wrap.clientWidth
      const h = wrap.clientHeight
      built.islands.forEach((isl) => {
        const el = pinRefs.current[isl.id]
        if (!el) return
        proj.set(0, isl.pinOffset, 0).applyMatrix4(isl.group.matrixWorld).project(camera)
        const behind = proj.z > 1
        const x = (proj.x * 0.5 + 0.5) * w
        const y = (-proj.y * 0.5 + 0.5) * h
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) translate(-50%, -100%)`
        el.style.opacity = behind ? "0" : ""
        el.style.zIndex = String(1000 - Math.round(proj.z * 1000))
      })
    }
    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      wrap.removeEventListener("pointerdown", onDown)
      window.removeEventListener("pointermove", onMove)
      window.removeEventListener("pointerup", onUp)
      window.removeEventListener("pointercancel", onUp)
      wrap.removeEventListener("wheel", onWheel)
      built.dispose()
      ship.dispose()
      routeGeo.dispose()
      routeMat.dispose()
      dimmables.forEach((x) => x.m.dispose())
      renderer.dispose()
      L.built = null
      L.renderer = null
      L.scene = null
    }
  }, [autoRotate])

  /* ---------------------------- lighting presets --------------------------- */
  React.useEffect(() => {
    const { built, renderer, scene } = live.current
    if (!built || !renderer || !scene) return
    const p = LIGHTING[lighting]
    const { ambient, hemi, sun, rim, glow } = built.lights
    ambient.color.setHex(p.ambient[0])
    ambient.intensity = p.ambient[1]
    hemi.color.setHex(p.hemi[0])
    hemi.groundColor.setHex(p.hemi[1])
    hemi.intensity = p.hemi[2]
    sun.color.setHex(p.sun[0])
    sun.intensity = p.sun[1]
    sun.position.set(...p.sun[2])
    rim.color.setHex(p.rim[0])
    rim.intensity = p.rim[1]
    glow.forEach((g) => (g.intensity = p.glow))
    scene.traverse((o) => {
      const mm = (o as THREE.Mesh).material as THREE.MeshStandardMaterial | undefined
      if (!mm || !("emissiveIntensity" in mm)) return
      if (mm.name === "glass") mm.emissiveIntensity = p.glass
      else if (mm.name === "lamp") mm.emissiveIntensity = p.glass + 0.6
    })
    ;(scene.fog as THREE.Fog).color.setHex(p.fog)
    renderer.toneMappingExposure = p.exposure
  }, [lighting, ready])

  /* ------------------------------ navigation ------------------------------ */
  const focus = React.useCallback((spot: IslandSpot | null) => {
    const L = live.current
    L.lastInteraction = performance.now()
    if (!spot || L.selectedId === spot.id) {
      L.selectedId = null
      setSelected(null)
      overviewTarget(L.mode, L.goalTarget)
      const aspect = wrapRef.current ? wrapRef.current.clientWidth / wrapRef.current.clientHeight : 1.6
      L.goal.radius = overviewRadius(aspect)
      L.goal.phi = OVERVIEW.phi
      return
    }
    L.selectedId = spot.id
    setSelected(spot)
    const [x, y, z] = spot.position
    L.goalTarget.set(x, y + 0.5, z)
    // look at the island from outside the ring, taking the shortest turn
    let theta = spot.kind === "home" ? L.goal.theta : Math.atan2(x, z)
    const twoPi = Math.PI * 2
    theta = L.goal.theta + ((((theta - L.goal.theta) % twoPi) + twoPi + Math.PI) % twoPi) - Math.PI
    L.goal.theta = theta
    L.goal.phi = 0.98
    const asp = wrapRef.current ? wrapRef.current.clientWidth / wrapRef.current.clientHeight : 1.6
    L.goal.radius = focusRadius(asp, spot.kind === "home")
  }, [overviewTarget])

  // switching mode re-frames the overview (unless an island is focused)
  React.useEffect(() => {
    const L = live.current
    if (!L.selectedId) overviewTarget(mode, L.goalTarget)
  }, [mode, overviewTarget])

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && focus(null)
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [focus])

  const dark = lighting === "night"

  return (
    <section
      ref={wrapRef}
      id="top"
      aria-label="互動 3D 群島：每座島代表一個章節"
      onPointerEnter={() => (live.current.hovered = true)}
      onPointerLeave={() => (live.current.hovered = false)}
      className={cn(
        "relative isolate h-[100svh] min-h-[640px] w-full overflow-hidden select-none touch-pan-y transition-[background] duration-700",
        dragging ? "cursor-grabbing" : "cursor-grab",
        dark ? "text-[#f3efe7]" : "text-ink",
        className,
      )}
      style={{ background: BG[lighting] }}
    >
      {/* giant faint wordmark behind the islands (Forma) */}
      <div
        aria-hidden
        style={{ fontSize: `${Math.min(21, 150 / Math.max(wordmark.length, 1))}vw` }}
        className={cn(
          "pointer-events-none absolute inset-x-0 -z-10 whitespace-nowrap text-center font-sans font-semibold leading-none tracking-[-0.06em] transition-colors duration-700",
          "top-[16%] md:top-[13%]",
          dark ? "text-white/[0.04]" : "text-black/[0.045]",
        )}
      >
        {wordmark}
      </div>

      {webglFailed && fallbackImage ? (
        <img src={fallbackImage} alt="浩宸群島" className="absolute inset-0 h-full w-full object-cover" />
      ) : (
        <canvas
          ref={canvasRef}
          className={cn("absolute inset-0 h-full w-full transition-opacity duration-1000", ready ? "opacity-100" : "opacity-0")}
        />
      )}

      {/* soft wash behind the headline so small copy stays legible over islands */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-10 transition-[background] duration-700"
        style={{ background: WASH[lighting] }}
      />

      {/* overlay copy */}
      <div
        className={cn(
          "pointer-events-none absolute inset-0 z-20 transition-[opacity,filter] duration-500",
          selected && "opacity-25 blur-[3px]",
        )}
      >
        {children}
      </div>

      {/* projected island pins (HEART-style numbered tags) */}
      <div className="pointer-events-none absolute inset-0 z-30">
        {islands.map((s) => {
          const active = selected?.id === s.id
          return (
            <button
              key={s.id}
              ref={(el) => {
                pinRefs.current[s.id] = el
              }}
              type="button"
              onClick={() => focus(s)}
              aria-pressed={active}
              aria-label={`${s.num} ${s.label}：${s.summary}`}
              className={cn(
                "group pointer-events-auto absolute left-0 top-0 flex items-center gap-1.5 rounded-full py-1 pl-1 pr-3 text-[12px] font-semibold shadow-[0_6px_20px_-6px_rgba(0,0,0,0.35)] transition-[opacity,background,color] duration-300 will-change-transform",
                "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-tomato",
                active ? "bg-ink text-white" : "bg-white/95 text-ink hover:bg-white",
                mode === "sail" && s.kind !== "port" && !active && "bg-white/60 text-ink/55",
                mode === "sail" && s.kind === "port" && !active && "ring-2 ring-tomato/70 ring-offset-2 ring-offset-transparent",
                !ready && "opacity-0",
              )}
            >
              <span
                className={cn(
                  "grid h-6 min-w-6 place-items-center rounded-full px-1 font-serif text-[13px] italic",
                  active ? "bg-tomato text-white" : "bg-tomato/12 text-tomato",
                )}
              >
                {active ? <X className="h-3.5 w-3.5" /> : s.num}
              </span>
              <span className="hidden whitespace-nowrap sm:inline">{s.label}</span>
              <Plus className="hidden h-3 w-3 opacity-40 transition-transform group-hover:rotate-90 sm:block" />
              {/* stem */}
              <span className="absolute left-1/2 top-full h-3 w-px -translate-x-1/2 bg-current opacity-30" />
            </button>
          )
        })}
      </div>

      {/* right: island index (HEART "policy index") */}
      <nav
        aria-label="群島索引"
        className={cn(
          "absolute right-5 top-1/2 z-30 hidden w-60 -translate-y-1/2 rounded-3xl p-2 backdrop-blur-xl xl:block",
          dark ? "bg-white/[0.06] ring-1 ring-white/10" : "bg-white/55 ring-1 ring-black/5",
        )}
      >
        <p className={cn("px-3 pb-1 pt-2 text-[11px] font-semibold", dark ? "text-white/50" : "text-ink/45")}>
          The island index
        </p>
        <ul>
          {islands.map((s) => (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => focus(s)}
                className={cn(
                  "flex w-full items-baseline gap-3 rounded-2xl px-3 py-2 text-left transition-colors",
                  selected?.id === s.id
                    ? "bg-ink text-white"
                    : dark
                      ? "hover:bg-white/10"
                      : "hover:bg-white/80",
                )}
              >
                <span className="w-6 font-serif text-lg italic text-tomato">{s.num}</span>
                <span className="text-sm font-semibold">{s.label}</span>
                <span className="ml-auto text-[11px] opacity-50">{s.labelEn}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* focused island card */}
      {selected && (
        <div className="absolute inset-x-4 bottom-24 z-40 sm:inset-x-auto sm:bottom-28 sm:right-6 sm:w-[360px] xl:right-72 animate-[rise_.45s_cubic-bezier(.2,.8,.2,1)]">
          <div className="rounded-3xl bg-white/95 p-5 text-ink shadow-[0_30px_80px_-20px_rgba(0,0,0,0.35)] backdrop-blur-xl">
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-serif text-4xl italic leading-none text-tomato">{selected.num}</p>
                <h2 className="mt-2 text-xl font-semibold leading-tight">{selected.label}</h2>
                <p className="text-xs text-ink/50">{selected.labelEn}</p>
              </div>
              <button
                type="button"
                onClick={() => focus(null)}
                aria-label="關閉"
                className="grid h-9 w-9 place-items-center rounded-full bg-ink/5 hover:bg-ink/10"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <p className="mt-3 text-[15px] leading-relaxed text-ink/70">{selected.summary}</p>
            <button
              type="button"
              onClick={() => onNavigate?.(selected.section)}
              className="mt-4 inline-flex h-11 items-center gap-2 rounded-full bg-ink px-5 text-sm font-semibold text-white transition-transform hover:-translate-y-0.5"
            >
              前往這座島 <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* voyage switch: 我想報考 / 我已錄取 */}
      {onModeChange && (
        <div className="absolute left-1/2 top-[76px] z-40 -translate-x-1/2 sm:top-[84px]">
          <div
            role="radiogroup"
            aria-label="選擇你的身分"
            className={cn(
              "flex items-center rounded-full p-1 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.3)] backdrop-blur-xl",
              dark ? "bg-white/10 ring-1 ring-white/15" : "bg-white/80 ring-1 ring-black/5",
            )}
          >
            {(
              [
                ["sail", Sailboat, "我想報考"],
                ["docked", Anchor, "我已錄取"],
              ] as const
            ).map(([m, Icon, label]) => (
              <button
                key={m}
                type="button"
                role="radio"
                aria-checked={mode === m}
                onClick={() => {
                  focus(null)
                  onModeChange(m)
                }}
                className={cn(
                  "flex h-10 items-center gap-2 whitespace-nowrap rounded-full px-4 text-[14px] font-semibold transition-colors",
                  mode === m ? "bg-tomato text-white" : dark ? "text-white/75 hover:text-white" : "text-ink/65 hover:text-ink",
                )}
              >
                <Icon className="h-4 w-4" />
                {label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* bottom toolbar: atmosphere + reset */}
      <div className="absolute bottom-5 left-1/2 z-40 flex -translate-x-1/2 items-center gap-2">
        <div
          role="radiogroup"
          aria-label="光線"
          className={cn(
            "flex items-center rounded-full p-1 backdrop-blur-xl",
            dark ? "bg-white/10 ring-1 ring-white/10" : "bg-white/70 ring-1 ring-black/5",
          )}
        >
          {(
            [
              ["day", Sun, "白天"],
              ["sunset", Sunset, "黃昏"],
              ["night", Moon, "夜晚"],
            ] as const
          ).map(([mode, Icon, label]) => (
            <button
              key={mode}
              type="button"
              role="radio"
              aria-checked={lighting === mode}
              onClick={() => setLighting(mode)}
              className={cn(
                "flex h-9 items-center gap-1.5 rounded-full px-3 text-xs font-semibold transition-colors",
                lighting === mode ? "bg-ink text-white" : dark ? "text-white/70 hover:text-white" : "text-ink/60 hover:text-ink",
              )}
            >
              <Icon className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{label}</span>
            </button>
          ))}
        </div>
        {selected && (
          <button
            type="button"
            onClick={() => focus(null)}
            className={cn(
              "flex h-11 items-center gap-1.5 whitespace-nowrap rounded-full px-4 text-xs font-semibold backdrop-blur-xl",
              dark ? "bg-white/10 text-white ring-1 ring-white/10" : "bg-white/70 ring-1 ring-black/5",
            )}
          >
            <RotateCcw className="h-3.5 w-3.5" /> 全景
          </button>
        )}
      </div>
    </section>
  )
}
