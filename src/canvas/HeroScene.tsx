import { Suspense, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Line } from '@react-three/drei'
import { MathUtils, type Group, type Vector3Tuple } from 'three'

const NODE_COUNT = 24
const NETWORK_RADIUS = 1.55
const CONNECTION_DISTANCE = 1.22

const nodes: Vector3Tuple[] = Array.from({ length: NODE_COUNT }, (_, index) => {
  const y = 1 - (index / (NODE_COUNT - 1)) * 2
  const ringRadius = Math.sqrt(1 - y * y)
  const angle = Math.PI * (3 - Math.sqrt(5)) * index

  return [
    Math.cos(angle) * ringRadius * NETWORK_RADIUS,
    y * NETWORK_RADIUS,
    Math.sin(angle) * ringRadius * NETWORK_RADIUS,
  ]
})

const connections = nodes.flatMap((start, startIndex) =>
  nodes.slice(startIndex + 1).flatMap((end, offset) => {
    const distance = Math.hypot(
      start[0] - end[0],
      start[1] - end[1],
      start[2] - end[2],
    )

    return distance <= CONNECTION_DISTANCE
      ? [{ start, end, key: `${startIndex}-${startIndex + offset + 1}` }]
      : []
  }),
)

function Network() {
  const cluster = useRef<Group>(null)

  useFrame(({ pointer }, delta) => {
    if (!cluster.current) return

    cluster.current.rotation.y = MathUtils.damp(
      cluster.current.rotation.y,
      pointer.x * 0.13,
      3,
      delta,
    )
    cluster.current.rotation.x = MathUtils.damp(
      cluster.current.rotation.x,
      -pointer.y * 0.1,
      3,
      delta,
    )
  })

  return (
    <Float speed={0.75} rotationIntensity={0.025} floatIntensity={0.18}>
      <group ref={cluster}>
        {connections.map(({ start, end, key }, index) => (
          <Line
            key={key}
            points={[start, end]}
            color={index % 4 === 0 ? '#818cf8' : '#38bdf8'}
            lineWidth={0.8}
            transparent
            opacity={0.28}
            depthWrite={false}
          />
        ))}
        {nodes.map((position, index) => (
          <mesh key={index} position={position}>
            <sphereGeometry args={[index % 5 === 0 ? 0.065 : 0.042, 10, 10]} />
            <meshStandardMaterial
              color={index % 3 === 0 ? '#a5b4fc' : '#7dd3fc'}
              emissive={index % 3 === 0 ? '#4f46e5' : '#0284c7'}
              emissiveIntensity={0.65}
              metalness={0.35}
              roughness={0.3}
            />
          </mesh>
        ))}
        <mesh>
          <icosahedronGeometry args={[0.43, 1]} />
          <meshStandardMaterial
            color="#bae6fd"
            emissive="#2563eb"
            emissiveIntensity={0.45}
            metalness={0.55}
            roughness={0.28}
            wireframe
            transparent
            opacity={0.62}
          />
        </mesh>
      </group>
    </Float>
  )
}

function SceneFallback() {
  return (
    <svg
      className="hero-scene-fallback"
      viewBox="0 0 480 420"
      role="img"
      aria-label="Illustration of a connected geometric node cluster"
    >
      <g fill="none" stroke="#38bdf8" strokeOpacity=".32" strokeWidth="1">
        <path d="m105 112 89 47 93-78 93 86-47 104-102 59-103-62-23-103 135 6 93 86-205 11 66-109 111 12" />
      </g>
      <g fill="#7dd3fc">
        <circle cx="105" cy="112" r="5" />
        <circle cx="194" cy="159" r="4" />
        <circle cx="287" cy="81" r="6" />
        <circle cx="380" cy="167" r="4" />
        <circle cx="333" cy="271" r="5" />
        <circle cx="231" cy="330" r="4" />
        <circle cx="128" cy="268" r="6" />
        <circle cx="105" cy="165" r="4" />
        <circle cx="240" cy="171" r="5" />
        <circle cx="194" cy="280" r="4" />
        <circle cx="305" cy="183" r="5" />
      </g>
    </svg>
  )
}

export default function HeroScene() {
  const isMobile = typeof window !== 'undefined'
    && window.matchMedia('(max-width: 640px)').matches
  const dpr = typeof window === 'undefined' || isMobile
    ? 1
    : Math.min(window.devicePixelRatio || 1, 1.5)

  return (
    <Canvas
      camera={{ position: [0, 0, 5.2], fov: 42 }}
      dpr={dpr}
      gl={{ alpha: true, antialias: dpr > 1, powerPreference: 'low-power' }}
      fallback={<SceneFallback />}
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.45} />
        <pointLight position={[3.5, 2, -2]} intensity={8} distance={7} color="#38bdf8" />
        <pointLight position={[-3, -1.5, -2]} intensity={6} distance={6} color="#6366f1" />
        <Network />
      </Suspense>
    </Canvas>
  )
}
