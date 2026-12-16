import { useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float, Sparkles } from '@react-three/drei'
import type { Group } from 'three'

function Rig() {
  const ref = useRef<Group>(null)
  useFrame((state) => {
    const { camera, pointer } = state
    camera.position.x += (pointer.x * 1.6 - camera.position.x) * 0.04
    camera.position.y += (pointer.y * 1.0 - camera.position.y) * 0.04
    camera.lookAt(0, 0, 0)
    if (ref.current) {
      ref.current.rotation.y += (pointer.x * 0.0008 - ref.current.rotation.y) * 0.025
    }
  })

  return (
    <group ref={ref}>
      <Float speed={1.4} rotationIntensity={0.6} floatIntensity={1.1}>
        <mesh position={[2.4, 0.3, -1]}>
          <icosahedronGeometry args={[1.05, 1]} />
          <meshStandardMaterial color="#0D8F65" emissive="#07563F" emissiveIntensity={0.9} wireframe />
        </mesh>
      </Float>

      <Float speed={1.25} rotationIntensity={0.8} floatIntensity={1.25}>
        <mesh position={[3.25, -0.65, -1.7]} rotation={[0.35, 0.5, 0.2]}>
          <torusKnotGeometry args={[0.38, 0.105, 120, 16, 2, 3]} />
          <meshStandardMaterial color="#38C995" metalness={0.72} roughness={0.22} emissive="#087A56" emissiveIntensity={0.65} />
        </mesh>
      </Float>

      <Float speed={1.8} rotationIntensity={0.35} floatIntensity={1.4}>
        <mesh position={[-2.9, 1.2, -1.6]} rotation={[0.1, 0.5, 0.05]}>
          <boxGeometry args={[1.7, 1.05, 0.05]} />
          <meshStandardMaterial color="#24282B" emissive="#087A56" emissiveIntensity={0.25} transparent opacity={0.85} />
        </mesh>
      </Float>
      <Float speed={1.5} rotationIntensity={0.3} floatIntensity={1.2}>
        <mesh position={[0.2, -1.7, -2.2]} rotation={[-0.08, -0.3, 0]}>
          <boxGeometry args={[2.3, 1.2, 0.05]} />
          <meshStandardMaterial color="#24282B" emissive="#38C995" emissiveIntensity={0.3} transparent opacity={0.8} />
        </mesh>
      </Float>
      <Float speed={2.1} rotationIntensity={0.4} floatIntensity={1.6}>
        <mesh position={[-1.2, -0.7, -0.6]} rotation={[0.15, 0.9, -0.1]}>
          <boxGeometry args={[0.95, 0.62, 0.05]} />
          <meshStandardMaterial color="#292D30" emissive="#087A56" emissiveIntensity={0.35} transparent opacity={0.85} />
        </mesh>
      </Float>

      <mesh rotation={[Math.PI / 2.15, 0.3, 0]} position={[2.4, 0.3, -1]}>
        <torusGeometry args={[1.7, 0.008, 12, 90]} />
        <meshStandardMaterial color="#0D8F65" emissive="#0D8F65" emissiveIntensity={0.8} transparent opacity={0.6} />
      </mesh>
      <mesh rotation={[Math.PI / 1.8, -0.5, 0.4]} position={[2.4, 0.3, -1]}>
        <torusGeometry args={[2.15, 0.006, 12, 90]} />
        <meshStandardMaterial color="#38C995" emissive="#38C995" emissiveIntensity={0.6} transparent opacity={0.4} />
      </mesh>

      {[[-2, -1.4, -2], [3.4, 1.6, -2.4], [-3.4, 0.2, -1], [1.2, 2.1, -2.8]].map((p, i) => (
        <mesh key={i} position={p as [number, number, number]}>
          <sphereGeometry args={[0.045, 12, 12]} />
          <meshStandardMaterial color="#34d399" emissive="#34d399" emissiveIntensity={2} />
        </mesh>
      ))}
      <gridHelper args={[24, 24, '#1A5A43', '#17191B']} position={[0, -2.6, -4]} />
      <Sparkles count={110} scale={[14, 8, 8]} size={2} speed={0.32} opacity={0.55} color="#A6F3D0" position={[0, 0, -2]} />
    </group>
  )
}

export default function HeroScene() {
  const reduced = typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const mobile = typeof window !== 'undefined' && window.innerWidth < 700
  if (reduced) return <div className="hero-fallback" aria-hidden />
  return (
    <div className="hero-canvas" aria-hidden>
      <Canvas
        dpr={mobile ? [1, 1.3] : [1, 1.75]}
        camera={{ position: [0, 0, 7], fov: 46 }}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        style={{ pointerEvents: 'auto' }}
      >
        <ambientLight intensity={0.35} />
        <pointLight position={[4, 4, 4]} intensity={26} color="#38C995" />
        <pointLight position={[-4, -2, 2]} intensity={16} color="#0D8F65" />
        <directionalLight position={[0, 5, 4]} intensity={1.1} color="#C6F7E3" />
        <Rig />
        {!mobile && <Sparkles count={70} scale={10} size={1.4} speed={0.25} opacity={0.4} color="#C6F7E3" />}
      </Canvas>
    </div>
  )
}
