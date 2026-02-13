import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import * as THREE from 'three'

function HeartMesh() {
  const group = useRef()
  const abstractRef = useRef()
  const heartRef = useRef()
  const timeRef = useRef(0)

  const heartGeometry = useMemo(() => {
    const shape = new THREE.Shape()
    const x = 0
    const y = 0

    // 2D heart curve, then extruded into 3D
    shape.moveTo(x, y + 0.5)
    shape.bezierCurveTo(x - 0.7, y + 1.4, x - 1.8, y + 0.9, x - 1.8, y + 0.1)
    shape.bezierCurveTo(x - 1.8, y - 0.8, x - 0.9, y - 1.5, x, y - 0.7)
    shape.bezierCurveTo(x + 0.9, y - 1.5, x + 1.8, y - 0.8, x + 1.8, y + 0.1)
    shape.bezierCurveTo(x + 1.8, y + 0.9, x + 0.7, y + 1.4, x, y + 0.5)

    const extrudeSettings = {
      depth: 0.5,
      bevelEnabled: true,
      bevelSegments: 8,
      steps: 2,
      bevelSize: 0.15,
      bevelThickness: 0.15,
    }

    return new THREE.ExtrudeGeometry(shape, extrudeSettings)
  }, [])

  useFrame((state, delta) => {
    timeRef.current += delta
    const t = (timeRef.current % 6) / 6 // 6 second cycle

    // Continuous spin
    if (group.current) {
      group.current.rotation.y = state.clock.getElapsedTime() * 0.7
      group.current.rotation.x = 0.25 * Math.sin(state.clock.getElapsedTime() * 0.5)
    }

    // 0 -> 1 -> 0 curve for morphing between abstract and heart
    const phase = t < 0.5 ? t / 0.5 : (1 - (t - 0.5) / 0.5)
    const pop = Math.sin(phase * Math.PI) // 0 -> 1 -> 0

    if (abstractRef.current && heartRef.current) {
      const abstractScale = 1 - phase * 0.9
      abstractRef.current.scale.setScalar(Math.max(abstractScale, 0.05))

      const heartScale = 0.5 + pop * 0.7
      heartRef.current.scale.set(heartScale, heartScale, heartScale)
      heartRef.current.position.y = 0.15 + pop * 0.25

      abstractRef.current.visible = phase < 0.98
      heartRef.current.visible = phase > 0.02
    }
  })

  return (
    <group ref={group}>
      <ambientLight intensity={0.9} />
      <pointLight position={[3, 4, 4]} intensity={1.6} color="#ff7aa2" />
      <pointLight position={[-3, -4, -2]} intensity={0.8} color="#ffd1e3" />

      {/* Abstract glowing knot that morphs into a heart */}
      <mesh ref={abstractRef} castShadow receiveShadow>
        <torusKnotGeometry args={[0.6, 0.22, 220, 32, 2, 3]} />
        <meshStandardMaterial
          color="#ff4d88"
          emissive="#ff9ac4"
          emissiveIntensity={0.4}
          roughness={0.25}
          metalness={0.8}
        />
      </mesh>

      {/* Proper 3D heart that "pops" out */}
      <mesh ref={heartRef} geometry={heartGeometry} castShadow receiveShadow>
        <meshStandardMaterial
          color="#ff2e7a"
          emissive="#ff9ac4"
          emissiveIntensity={0.65}
          roughness={0.18}
          metalness={0.85}
        />
      </mesh>

      {/* Subtle floating sparkles */}
      <mesh position={[1.1, 0.9, 0.4]}>
        <sphereGeometry args={[0.13, 24, 24]} />
        <meshStandardMaterial color="#ffe6f7" emissive="#ffe6f7" emissiveIntensity={0.8} />
      </mesh>
      <mesh position={[-1.2, -0.4, -0.5]}>
        <sphereGeometry args={[0.09, 24, 24]} />
        <meshStandardMaterial color="#ffd1e3" emissive="#ffd1e3" emissiveIntensity={0.7} />
      </mesh>
    </group>
  )
}

export default function HeartScene() {
  return (
    <Canvas
      className="heart-canvas"
      camera={{ position: [2.2, 1.8, 2.4], fov: 45 }}
    >
      <color attach="background" args={['#120616']} />
      <HeartMesh />
      <OrbitControls
        enablePan={false}
        enableZoom={false}
        autoRotate
        autoRotateSpeed={1.1}
      />
    </Canvas>
  )
}

