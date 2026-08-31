"use client"

import { useEffect, useMemo, useRef, useState, type ReactNode } from "react"
import { Canvas, useFrame } from "@react-three/fiber"
import * as THREE from "three"
import type { Group } from "three"

/**
 * Bugdroid en malla de alambre, girando sobre su eje.
 *
 * Portado del componente de v0. Tres cambios respecto al original:
 *
 * 1. Sin OrbitControls. Es justo lo que permitía hacer zoom y arrastrar, y
 *    arrastrar interrumpe el giro. Al quitarlo también se va la dependencia
 *    de @react-three/drei entera.
 * 2. Sin las cinco capas CRT que traía. La página ya tiene su capa CRT
 *    global; apilar otra encima sería repetir el problema que tenía este
 *    portafolio al principio: seis efectos a pantalla completa a la vez.
 * 3. Solo dibuja cuando se ve. Fuera del viewport el bucle se apaga, para
 *    no competir con el canvas del fondo por la GPU.
 */

const GREEN = "#3ddc84" // el verde de Android. El original usaba #00ff00,
// que sobre este fondo violeta vibra; una línea si lo prefieres puro.

function Part({
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  solid,
  wire,
  children,
}: {
  position?: [number, number, number]
  rotation?: [number, number, number]
  solid: THREE.Material
  wire: THREE.Material
  children: ReactNode
}) {
  // La malla sólida negra va delante para tapar las líneas de la cara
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
    // Ligado a delta, no al frame: gira a la misma velocidad a 60 y a 144 Hz.
    if (spin && ref.current) ref.current.rotation.y += delta * 0.32
  })

  const solid = useMemo(
    () => new THREE.MeshPhongMaterial({ color: "#0b090f", flatShading: true }),
    [],
  )
  const wire = useMemo(
    () => new THREE.MeshBasicMaterial({ color: GREEN, wireframe: true, side: THREE.FrontSide }),
    [],
  )

  useEffect(() => () => {
    solid.dispose()
    wire.dispose()
  }, [solid, wire])

  const parts = { solid, wire }

  return (
    <group ref={ref} position={[0, -0.3, 0]}>
      <Part {...parts}>
        <cylinderGeometry args={[1, 1, 1.6, 36, 36, false]} />
      </Part>

      <Part {...parts} position={[0, 0.88, 0]}>
        <sphereGeometry args={[1, 36, 36, 0, Math.PI * 2, 0, Math.PI / 2]} />
      </Part>

      {/* Tapa inferior de la cabeza */}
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

export default function AndroidDroid() {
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
      // pointer-events-none: el droide es decorativo. Sin esto el canvas se
      // come clics y gestos de scroll sobre su área.
      className="pointer-events-none aspect-square w-44 select-none sm:w-56"
    >
      <Canvas
        camera={{ position: [0, 1.2, 5.2], fov: 46 }}
        // Sin movimiento, se pinta un fotograma y se para el bucle.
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
