import { useEffect, useMemo, useRef, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Html, OrbitControls, Sparkles, Stars } from '@react-three/drei'
import * as THREE from 'three'

type Props = {
  selected: string | null
  onSelect: (id: any) => void
  labels: boolean
  playing: boolean
  speed: number
  resetToken: number
}

type V3 = [number, number, number]

function curveFrom(points: V3[]) {
  return new THREE.CatmullRomCurve3(points.map(([x, y, z]) => new THREE.Vector3(x, y, z)))
}

function Tube({ points, radius, color, emissive = color }: {
  points: V3[]
  radius: number
  color: string
  emissive?: string
}) {
  const curve = useMemo(() => curveFrom(points), [points])
  return (
    <mesh>
      <tubeGeometry args={[curve, 48, radius, 10, false]} />
      <meshStandardMaterial color={color} roughness={0.42} metalness={0.08} emissive={emissive} emissiveIntensity={0.22} />
    </mesh>
  )
}

function PartLabel({ children, position, color = '#dceaff' }: {
  children: React.ReactNode
  position: V3
  color?: string
}) {
  return (
    <Html position={position} center distanceFactor={8} style={{ pointerEvents: 'none' }}>
      <div style={{
        color, background: 'rgba(5,12,27,.88)', border: `1px solid ${color}`,
        borderRadius: 7, padding: '5px 8px', fontSize: 10, fontWeight: 800,
        letterSpacing: '.08em', whiteSpace: 'nowrap', boxShadow: `0 0 16px ${color}44`
      }}>{children}</div>
    </Html>
  )
}

function Selectable({ id, onSelect, children }: {
  id: string
  onSelect: (id: any) => void
  children: React.ReactNode
}) {
  return <group onClick={(e) => { e.stopPropagation(); onSelect(id) }} onPointerDown={(e) => { e.stopPropagation(); onSelect(id) }}>{children}</group>
}

function SignalParticles({ playing, speed }: { playing: boolean; speed: number }) {
  const refs = useRef<(THREE.Mesh | null)[]>([])
  useFrame(({ clock }) => {
    refs.current.forEach((mesh, i) => {
      if (!mesh) return
      const t = (clock.elapsedTime * speed * 0.34 + i * 0.24) % 1
      mesh.position.set(-0.25 + t * 2.65, 0.02 + Math.sin(t * 18 + i) * 0.035, 0.04)
      mesh.visible = playing
    })
  })
  return (
    <>
      {Array.from({ length: 5 }, (_, i) => (
        <mesh key={i} ref={(node) => { refs.current[i] = node }} visible={playing}>
          <sphereGeometry args={[0.075, 20, 20]} />
          <meshStandardMaterial color="#7df9ff" emissive="#29d9ff" emissiveIntensity={3.2} />
        </mesh>
      ))}
    </>
  )
}

function CameraReset({ resetToken, controlsRef }: { resetToken: number; controlsRef: any }) {
  const { camera } = useThree()
  useEffect(() => {
    camera.position.set(0, 0.45, 8.4)
    camera.lookAt(0, 0, 0)
    controlsRef.current?.target?.set(0, 0, 0)
    controlsRef.current?.update?.()
  }, [resetToken, camera, controlsRef])
  return null
}

function NeuronModel({ selected, onSelect, labels, playing, speed }: Omit<Props, 'resetToken'>) {
  const cyan = '#39e6d0'
  const pink = '#ff91b7'
  const blue = '#71baff'
  const gold = '#f7bd45'

  const dendritePaths: V3[][] = [
    [[-1.75, 0.16, 0], [-2.35, 0.62, 0.02], [-2.85, 1.18, 0.04], [-3.45, 1.48, 0.04]],
    [[-2.35, 0.62, 0.02], [-2.42, 1.15, 0.05], [-2.65, 1.62, 0.06]],
    [[-2.55, 1.02, 0.02], [-3.05, 0.98, 0.04], [-3.55, 1.13, 0.04]],
    [[-1.78, -0.12, 0], [-2.3, -0.55, 0.03], [-2.75, -1.08, 0.05], [-3.3, -1.35, 0.05]],
    [[-2.3, -0.55, 0.03], [-2.28, -1.02, 0.05], [-2.52, -1.48, 0.05]],
    [[-2.58, -0.88, 0.03], [-3.04, -0.82, 0.05], [-3.45, -0.98, 0.05]],
    [[-1.9, 0.08, 0.02], [-2.75, 0.18, 0.04], [-3.35, 0.38, 0.05]],
  ]

  return (
    <>
      <color attach="background" args={['#071225']} />
      <fog attach="fog" args={['#071225', 10, 22]} />
      <ambientLight intensity={1.05} />
      <directionalLight position={[3, 5, 6]} intensity={2.1} color="#d8f4ff" />
      <pointLight position={[-2, 1.8, 2]} intensity={2.4} color="#32dfd0" />
      <pointLight position={[2.6, -1, 2]} intensity={2.1} color="#ff8bb7" />
      <Stars radius={35} depth={25} count={650} factor={2.2} saturation={0} fade speed={0.35} />
      <Sparkles count={45} scale={[8, 4, 3]} size={1.8} speed={0.25} color="#70cfff" opacity={0.45} />

      {/* Dendrites: branching receiving processes */}
      <Selectable id="dendrites" onSelect={onSelect}>
        {dendritePaths.map((path, i) => <Tube key={i} points={path} radius={0.055} color={cyan} />)}
        <mesh position={[-1.82, 0.1, 0]}>
          <sphereGeometry args={[0.12, 20, 20]} />
          <meshStandardMaterial color={cyan} emissive={cyan} emissiveIntensity={0.6} />
        </mesh>
        {selected === 'dendrites' && <PartLabel position={[-2.95, 1.75, 0] } color={cyan}>DENDRITES</PartLabel>}
      </Selectable>

      {/* Soma and nucleus */}
      <Selectable id="soma" onSelect={onSelect}>
        <mesh position={[-1.15, 0, 0]} scale={[0.78, 0.67, 0.58]}>
          <sphereGeometry args={[1, 48, 48]} />
          <meshStandardMaterial color="#536fd0" roughness={0.32} metalness={0.12} emissive="#253a9c" emissiveIntensity={0.42} />
        </mesh>
        <mesh position={[-1.36, 0.17, 0.48]} scale={[0.19, 0.16, 0.08]}>
          <sphereGeometry args={[1, 24, 24]} />
          <meshStandardMaterial color="#a9baff" roughness={0.3} />
        </mesh>
        {labels && <PartLabel position={[-1.18, -0.78, 0]} color="#aabaff">SOMA</PartLabel>}
      </Selectable>

      <Selectable id="nucleus" onSelect={onSelect}>
        <mesh position={[-1.05, 0.08, 0.47]} scale={[0.29, 0.29, 0.16]}>
          <sphereGeometry args={[1, 36, 36]} />
          <meshStandardMaterial color="#ff9fc9" roughness={0.28} emissive="#ff5fa8" emissiveIntensity={0.38} />
        </mesh>
        {labels && <PartLabel position={[-1.05, 0.62, 0.3]} color={pink}>NUCLEUS</PartLabel>}
      </Selectable>

      {/* Axon hillock */}
      <Selectable id="axon-hillock" onSelect={onSelect}>
        <mesh position={[-0.34, 0, 0]} rotation={[0, 0, Math.PI / 2]} scale={[0.34, 0.27, 0.28]}>
          <coneGeometry args={[0.55, 0.75, 32]} />
          <meshStandardMaterial color="#e5a84c" roughness={0.36} emissive="#9b5c17" emissiveIntensity={0.3} />
        </mesh>
        {labels && <PartLabel position={[-0.35, -0.58, 0]} color={gold}>AXON HILLOCK</PartLabel>}
      </Selectable>

      {/* Axon shaft */}
      <Selectable id="axon" onSelect={onSelect}>
        <Tube points={[[-0.1, 0, 0], [0.75, 0.015, 0], [1.55, 0, 0], [2.35, 0, 0]]} radius={0.105} color="#e9a83f" />
        {labels && <PartLabel position={[1.25, -0.42, 0]} color="#ffd17a">AXON</PartLabel>}
      </Selectable>

      {/* Myelin segments */}
      <Selectable id="myelin" onSelect={onSelect}>
        {[0.12, 0.72, 1.32, 1.92].map((x, i) => (
          <mesh key={i} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]} scale={[0.17, 0.22, 0.22]}>
            <capsuleGeometry args={[0.48, 0.72, 8, 16]} />
            <meshStandardMaterial color={i % 2 ? '#ffd06a' : '#f3b842'} roughness={0.3} metalness={0.12} emissive="#9a651c" emissiveIntensity={0.35} />
          </mesh>
        ))}
        {labels && <PartLabel position={[0.95, 0.55, 0]} color="#ffd17a">MYELIN SHEATH</PartLabel>}
      </Selectable>

      {/* Nodes of Ranvier */}
      <Selectable id="nodes" onSelect={onSelect}>
        {[0.42, 1.02, 1.62, 2.22].map((x, i) => (
          <mesh key={i} position={[x, 0, 0.015]}>
            <sphereGeometry args={[0.115, 20, 20]} />
            <meshStandardMaterial color="#43e6dc" emissive="#20cfc8" emissiveIntensity={1.1} />
          </mesh>
        ))}
        {labels && <PartLabel position={[1.72, -0.55, 0]} color={cyan}>NODES OF RANVIER</PartLabel>}
      </Selectable>

      {/* Axon terminal branches and synaptic knobs */}
      <Selectable id="terminals" onSelect={onSelect}>
        <Tube points={[[2.32, 0, 0], [2.7, 0.18, 0], [3.05, 0.52, 0], [3.38, 0.76, 0]]} radius={0.065} color={pink} />
        <Tube points={[[2.75, 0.22, 0], [3.08, 0.1, 0], [3.45, 0.12, 0]]} radius={0.06} color={pink} />
        <Tube points={[[2.7, -0.04, 0], [3.02, -0.38, 0], [3.38, -0.62, 0]]} radius={0.06} color={pink} />
        {labels && <PartLabel position={[3.18, 1.15, 0]} color={pink}>AXON TERMINALS</PartLabel>}
      </Selectable>

      <Selectable id="synaptic-knobs" onSelect={onSelect}>
        {[[3.42, 0.78, 0], [3.5, 0.12, 0], [3.42, -0.66, 0]].map((p, i) => (
          <mesh key={i} position={p as V3}>
            <sphereGeometry args={[0.17, 28, 28]} />
            <meshStandardMaterial color="#ff9bbb" roughness={0.25} emissive="#ff4f9c" emissiveIntensity={0.85} />
          </mesh>
        ))}
        {labels && <PartLabel position={[3.45, -1.05, 0]} color={pink}>SYNAPTIC KNOBS</PartLabel>}
      </Selectable>

      <SignalParticles playing={playing} speed={speed} />
    </>
  )
}

// Touch-optimized OrbitControls wrapper for mobile
function TouchOptimizedControls({ ref }: { ref: React.RefObject<any> }) {
  const { gl, camera, size } = useThree()
  const [isMobile, setIsMobile] = useState(false)
  const touchStart = useRef<{ x: number; y: number } | null>(null)
  const touchStartDistance = useRef<number>(0)
  const isPinching = useRef(false)
  const lastZoom = useRef(1)

  useEffect(() => {
    const checkMobile = () => {
      const isMobileDevice = /Android|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ||
                   (navigator.maxTouchPoints && navigator.maxTouchPoints > 1)
      setIsMobile(Boolean(isMobileDevice))
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  useEffect(() => {
    const canvas = gl.domElement
    if (!canvas) return

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }
        isPinching.current = false
      } else if (e.touches.length === 2) {
        // Pinch zoom start
        const dx = e.touches[0].clientX - e.touches[1].clientX
        const dy = e.touches[0].clientY - e.touches[1].clientY
        touchStartDistance.current = Math.sqrt(dx * dx + dy * dy)
        isPinching.current = true
        lastZoom.current = camera.zoom
      }
    }

    const handleTouchMove = (e: TouchEvent) => {
      if (!touchStart.current) return

      if (e.touches.length === 1 && !isPinching.current) {
        // Single finger rotate
        const deltaX = e.touches[0].clientX - touchStart.current.x
        const deltaY = e.touches[0].clientY - touchStart.current.y

        const controls = ref.current
        if (controls) {
          controls.rotateLeft(deltaX * 0.005)
          controls.rotateUp(deltaY * 0.005)
        }
        touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }
      } else if (e.touches.length === 2) {
        // Pinch zoom
        const dx = e.touches[0].clientX - e.touches[1].clientX
        const dy = e.touches[0].clientY - e.touches[1].clientY
        const distance = Math.sqrt(dx * dx + dy * dy)

        if (touchStartDistance.current > 0) {
          const scale = distance / touchStartDistance.current
          const controls = ref.current
          if (controls) {
            // Adjust camera distance for zoom
            const newDistance = controls.target.distanceTo(camera.position) / scale
            controls.dollyTo(newDistance)
          }
        }
        touchStartDistance.current = distance
      }
    }

    const handleTouchEnd = () => {
      touchStart.current = null
      touchStartDistance.current = 0
      isPinching.current = false
    }

    // Only add touch listeners on mobile
    if (isMobile) {
      canvas.addEventListener('touchstart', handleTouchStart, { passive: true })
      canvas.addEventListener('touchmove', handleTouchMove, { passive: false })
      canvas.addEventListener('touchend', handleTouchEnd, { passive: true })
      canvas.addEventListener('touchcancel', handleTouchEnd, { passive: true })
    }

    return () => {
      canvas.removeEventListener('touchstart', handleTouchStart)
      canvas.removeEventListener('touchmove', handleTouchMove)
      canvas.removeEventListener('touchend', handleTouchEnd)
      canvas.removeEventListener('touchcancel', handleTouchEnd)
    }
  }, [gl, camera, ref, isMobile])

  return null
}

export default function NeuronScene(props: Props) {
  const controlsRef = useRef<any>(null)

  return (
    <Canvas
      dpr={[1, 1.5]}
      camera={{ position: [0, 0.45, 8.4], fov: 42, near: 0.1, far: 100 }}
      gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }}
      style={{ width: '100%', height: '100%', display: 'block', touchAction: 'none' }}
    >
      <CameraReset resetToken={props.resetToken} controlsRef={controlsRef} />
      <NeuronModel
        selected={props.selected}
        onSelect={props.onSelect}
        labels={props.labels}
        playing={props.playing}
        speed={props.speed}
      />
      <OrbitControls
        ref={controlsRef}
        makeDefault
        enableDamping
        dampingFactor={0.07}
        minDistance={4.5}
        maxDistance={13}
        target={[0, 0, 0]}
        maxPolarAngle={Math.PI * 0.82}
        enablePan={false}
        enableZoom={true}
        rotateSpeed={0.7}
        zoomSpeed={1}
      />
      <TouchOptimizedControls ref={controlsRef} />
    </Canvas>
  )
}
