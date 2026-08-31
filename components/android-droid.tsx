"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import * as THREE from "three"
import type { Group, Material } from "three"

/**
 * Bugdroid en malla de alambre, girando sobre su eje.
 *
 * Implementación 3D. No se importa directamente: entra por
 * `android-mascot.tsx`, que la carga en su propio chunk porque three.js pesa
 * más que el resto de la página junta.
 *
 * Diferencias con el componente original de v0:
 *
 * 1. Sin OrbitControls. Era justo lo que permitía hacer zoom y arrastrar, y
 *    arrastrar interrumpe el giro. Al quitarlo se cae también la dependencia
 *    de @react-three/drei entera.
 * 2. Sin sus cinco capas CRT. La página ya tiene una capa CRT global;
 *    apilar otra encima repetiría el problema con el que empezó este
 *    portafolio: seis efectos a pantalla completa a la vez.
 * 3. Solo dibuja cuando se ve, para no competir con el canvas del fondo.
 */

/** Solo por si la hoja de estilos no ha llegado cuando se crea el material. */
const GREEN_FALLBACK = "#3ddc84"

/** El color vive en `--droid` (app/globals.css) como el resto de la paleta.
 *  Un canvas 3D no puede leer una var de CSS, pero sí resolverla en runtime,
 *  así que la hoja de estilos sigue siendo la única fuente de verdad. */
function readToken(name: string, fallback: string) {
  if (typeof window === "undefined") return fallback
  const value = getComputedStyle(document.documentElement).getPropertyValue(name).trim()
  return value || fallback
}

type Vec3 = [number, number, number]

function Part({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  solid,
  wire,
  children,
}: {
  position?: Vec3
  rotation?: Vec3
  solid: Material
  wire: Material
  children: ReactNode
}) {
  // La malla sólida oscura va debajo para tapar las líneas de la cara
  // trasera; sin ella el droide se ve como una jaula transparente.
  return (
    <group position={position} rotation={rotation}>
      <mesh material={solid}>{children}</mesh>
      <mesh material={wire}>{children}</mesh>
    </group>
  )
}

function Droid({ spin }: { spin: boolean }) {
  const ref = useRef<Group>(null)

  useFrame((_, delta) => {
    // Ligado a delta, no al frame: gira igual a 60 y a 144 Hz.
    if (spin && ref.current) ref.current.rotation.y += delta * 0.32
  })

  const [solid, wire] = useMemo(() => {
    const fill = new THREE.MeshPhongMaterial({
      color: readToken("--void", "#0b090f"),
      flatShading: true,
    })
    const mesh = new THREE.MeshBasicMaterial({
      color: readToken("--droid", GREEN_FALLBACK),
      wireframe: true,
      side: THREE.FrontSide,
    })
    return [fill, mesh] as const
  }, [])

  useEffect(
    () => () => {
      solid.dispose()
      wire.dispose()
    },
    [solid, wire],
  )

  const parts = { solid, wire }

  return (
    <group ref={ref} position={[0, 0.05, 0]}>
      {/* Torso */}
      <Part {...parts}>
        <cylinderGeometry args={[1, 1, 1.6, 36, 36, false]} />
      </Part>

      {/* Cabeza y su tapa inferior */}
      <Part {...parts} position={[0, 0.88, 0]}>
        <sphereGeometry args={[1, 36, 36, 0, Math.PI * 2, 0, Math.PI / 2]} />
      </Part>
      <Part {...parts} position={[0, 0.88, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <circleGeometry args={[1, 36]} />
      </Part>

      {/* Ojos */}
      <Part {...parts} position={[-0.45, 1.25, 0.9]}>
        <sphereGeometry args={[0.08, 16, 16]} />
      </Part>
      <Part {...parts} position={[0.45, 1.25, 0.9]}>
        <sphereGeometry args={[0.08, 16, 16]} />
      </Part>

      {/* Brazos */}
      <Part {...parts} position={[-1.3, 0.1, 0]}>
        <capsuleGeometry args={[0.25, 1.2, 8, 60]} />
      </Part>
      <Part {...parts} position={[1.3, 0.1, 0]}>
        <capsuleGeometry args={[0.25, 1.2, 8, 60]} />
      </Part>

      {/* Piernas */}
      <Part {...parts} position={[-0.4, -1.3, 0]}>
        <capsuleGeometry args={[0.25, 1, 8, 60]} />
      </Part>
      <Part {...parts} position={[0.4, -1.3, 0]}>
        <capsuleGeometry args={[0.25, 1, 8, 60]} />
      </Part>

      {/* Antenas */}
      <Part {...parts} position={[-0.48, 1.7, 0]} rotation={[0, 0, Math.PI / 4.5]}>
        <capsuleGeometry args={[0.06, 0.5, 6, 24]} />
      </Part>
      <Part {...parts} position={[0.48, 1.7, 0]} rotation={[0, 0, -Math.PI / 4.5]}>
        <capsuleGeometry args={[0.06, 0.5, 6, 24]} />
      </Part>
    </group>
  )
}

export function AndroidDroid() {
  const hostRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    const sync = () => setReduced(query.matches)
    sync()
    query.addEventListener("change", sync)
    return () => query.removeEventListener("change", sync)
  }, [])

  useEffect(() => {
    const host = hostRef.current
    if (!host) return
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      rootMargin: "120px",
    })
    observer.observe(host)
    return () => observer.disconnect()
  }, [])

  const spin = visible && !reduced

  return (
    <div
      ref={hostRef}
      role="img"
      aria-label="Mascota de Android en malla de alambre, girando sobre su eje"
      // El droide es decorativo: sin esto el canvas se come clics y gestos
      // de scroll sobre su área.
      className="pointer-events-none h-full w-full select-none"
    >
      <Canvas
        camera={{ position: [0, 0, 5.6], fov: 46 }}
        // Sin movimiento se pinta un fotograma y el bucle se detiene.
        frameloop={spin ? "always" : "demand"}
        gl={{ alpha: true, antialias: true }}
        dpr={[1, 1.75]}
      >
        <ambientLight intensity={0.3} />
        <directionalLight position={[2, 3, 3]} />
        <Droid spin={spin} />
      </Canvas>
    </div>
  )
}
