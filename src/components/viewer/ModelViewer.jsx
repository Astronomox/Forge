import { Suspense, useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Grid, GizmoHelper, GizmoViewport } from '@react-three/drei'
import * as THREE from 'three'

function PlaceholderModel() {
  return (
    <group>
      <mesh castShadow>
        <torusKnotGeometry args={[0.8, 0.25, 128, 32]} />
        <meshStandardMaterial color="#2563eb" metalness={0.5} roughness={0.3} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.2, 0]} receiveShadow>
        <planeGeometry args={[6, 6]} />
        <shadowMaterial opacity={0.1} />
      </mesh>
    </group>
  )
}

function Scene() {
  return (
    <>
      <perspectiveCamera makeDefault position={[3, 2, 4]} fov={50} />
      <OrbitControls enableDamping dampingFactor={0.07} minDistance={1} maxDistance={20} />
      <ambientLight intensity={0.8} />
      <directionalLight position={[8, 12, 6]} intensity={1.2} castShadow shadow-mapSize={[2048, 2048]} />
      <pointLight position={[-6, 4, -4]} intensity={0.5} color="#2563eb" />
      <Grid
        args={[30, 30]} cellSize={1}
        cellColor="rgba(37,99,235,0.08)"
        sectionSize={5} sectionColor="rgba(37,99,235,0.18)"
        fadeDistance={25} infiniteGrid
        position={[0, -1.2, 0]}
      />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1.21, 0]} receiveShadow>
        <planeGeometry args={[100, 100]} />
        <shadowMaterial opacity={0.08} />
      </mesh>
      <PlaceholderModel />
      <GizmoHelper alignment="bottom-right" margin={[52, 52]}>
        <GizmoViewport
          axisColors={['#ef4444', '#22c55e', '#3b82f6']}
          labelColor="rgba(15,25,50,0.5)"
        />
      </GizmoHelper>
    </>
  )
}

export function ModelViewer({ model }) {
  return (
    <div style={{ width: '100%', height: '100%', position: 'relative', background: '#eef2ff' }}>
      <Canvas shadows gl={{ antialias: true, alpha: false, powerPreference: 'high-performance' }} dpr={[1, 2]}>
        <color attach="background" args={['#eef2ff']} />
        <fog attach="fog" args={['#eef2ff', 30, 60]} />
        <Suspense fallback={null}>
          <Scene />
        </Suspense>
      </Canvas>
      <div className="viewer-info">
        PERSP · 3D · {model ? model.name?.toUpperCase() : 'NO MODEL'}
      </div>
      <div style={{
        position: 'absolute', bottom: 12, right: 12, zIndex: 10,
        display: 'flex', gap: 14, fontFamily: 'var(--font-mono)', fontSize: 9,
        color: 'var(--ink-40)', letterSpacing: '0.08em', textTransform: 'uppercase',
      }}>
        <span>Drag to rotate</span><span>Scroll to zoom</span><span>Right-click pan</span>
      </div>
    </div>
  )
}
