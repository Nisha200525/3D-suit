import React, { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { OrbitControls, ContactShadows } from '@react-three/drei'
import * as THREE from 'three'
import { useSuitStore } from '../store/suitStore'

function useMat(hex, roughness = 0.75, metalness = 0.05) {
  return useMemo(() => new THREE.MeshStandardMaterial({
    color: new THREE.Color(hex), roughness, metalness
  }), [hex, roughness, metalness])
}

// Rounded box helper using CapsuleGeometry approach via BoxGeometry with bevel
function RBox({ pos, size, mat, rx=0, ry=0, rz=0 }) {
  return (
    <mesh position={pos} rotation={[rx,ry,rz]} castShadow receiveShadow>
      <boxGeometry args={size} />
      <primitive object={mat} attach="material" />
    </mesh>
  )
}

function SuitFigure() {
  const store = useSuitStore()
  const root = useRef()

  // gentle sway
  useFrame(({ clock }) => {
    if (!root.current) return
    const t = clock.elapsedTime
    root.current.rotation.y = Math.sin(t * 0.35) * 0.10
    root.current.position.y = Math.sin(t * 0.55) * 0.015
  })

  // ── materials ──────────────────────────────────────────
  const mJacket  = useMat(store.jacketColor,  0.80, 0.06)
  const mPant    = useMat(store.pantColor,    0.82, 0.04)
  const mShirt   = useMat(store.shirtColor,   0.65, 0.00)
  const mTie     = useMat(store.tieColor,     0.55, 0.00)
  const mShoe    = useMat(store.shoeColor,    0.30, 0.22)
  const mBtn     = useMat(store.buttonColor,  0.25, 0.65)
  const mWaist   = useMat(store.waistcoatColor, 0.72, 0.05)
  const mSkin    = useMat('#c8956c',          0.88, 0.00)
  const mBelt    = useMat('#18120a',          0.28, 0.40)
  const mBuckle  = useMat('#c8a830',          0.18, 0.80)
  const mWhite   = useMat('#ffffff',          0.55, 0.00)
  const mSole    = useMat('#111111',          0.95, 0.00)
  const mShadow  = useMat('#888888',          0.90, 0.00)

  return (
    <group ref={root} position={[0, -0.15, 0]}>

      {/* ── HEAD ─────────────────────────────────── */}
      {/* <mesh position={[0, 2.30, 0]} castShadow>
        <sphereGeometry args={[0.195, 32, 32]} />
        <primitive object={mSkin} attach="material" />
      </mesh> */}

      {/* ── NECK ─────────────────────────────────── */}
      <mesh position={[0, 2.08, 0]} castShadow>
        <cylinderGeometry args={[0.075, 0.090, 0.20, 20]} />
        <primitive object={mSkin} attach="material" />
      </mesh>

      {/* ── SHIRT collar points ───────────────────── */}
      {store.shirt && <>
        <mesh position={[-0.055, 2.05, 0.095]} rotation={[0.15, 0.28, 0.10]} castShadow>
          <boxGeometry args={[0.090, 0.110, 0.025]} />
          <primitive object={mShirt} attach="material" />
        </mesh>
        <mesh position={[0.055, 2.05, 0.095]} rotation={[0.15,-0.28,-0.10]} castShadow>
          <boxGeometry args={[0.090, 0.110, 0.025]} />
          <primitive object={mShirt} attach="material" />
        </mesh>
      </>}

      {/* ── SHIRT torso ─────────────────────────────*/}
      {store.shirt && (
        <mesh position={[0, 1.52, 0]} castShadow>
          <boxGeometry args={[0.52, 0.88, 0.275]} />
          <primitive object={mShirt} attach="material" />
        </mesh>
      )}

      {/* ── TIE ─────────────────────────────────── */}
      {store.tie && <>
        {/* knot */}
        <mesh position={[0, 2.00, 0.148]} castShadow>
          <boxGeometry args={[0.065, 0.065, 0.030]} />
          <primitive object={mTie} attach="material" />
        </mesh>
        {/* body tapering down */}
        <mesh position={[0, 1.70, 0.152]} castShadow>
          <boxGeometry args={[0.058, 0.52, 0.018]} />
          <primitive object={mTie} attach="material" />
        </mesh>
        {/* pointed tip */}
        <mesh position={[0, 1.42, 0.152]} castShadow rotation={[0,0,0]}>
          <coneGeometry args={[0.035, 0.08, 4]} />
          <primitive object={mTie} attach="material" />
        </mesh>
        {/* tie clip */}
        {store.tieClip && (
          <mesh position={[0, 1.72, 0.158]} castShadow>
            <boxGeometry args={[0.085, 0.018, 0.010]} />
            <primitive object={mBuckle} attach="material" />
          </mesh>
        )}
      </>}

      {/* ── WAISTCOAT ────────────────────────────── */}
      {store.waistcoat && (
        <mesh position={[0, 1.50, 0.010]} castShadow>
          <boxGeometry args={[0.50, 0.86, 0.258]} />
          <primitive object={mWaist} attach="material" />
        </mesh>
      )}

      {/* ── JACKET BODY ─────────────────────────── */}
      {store.jacket && <>

        {/* main torso */}
        <mesh position={[0, 1.50, 0.020]} castShadow>
          <boxGeometry args={[0.72, 0.92, 0.310]} />
          <primitive object={mJacket} attach="material" />
        </mesh>

        {/* ── LEFT LAPEL */}
        <mesh position={[-0.115, 1.92, 0.168]} rotation={[0.05, 0.08, 0.30]} castShadow>
          <boxGeometry args={[0.110, 0.28, 0.028]} />
          <primitive object={mJacket} attach="material" />
        </mesh>
        {/* ── RIGHT LAPEL */}
        <mesh position={[0.115, 1.92, 0.168]} rotation={[0.05,-0.08,-0.30]} castShadow>
          <boxGeometry args={[0.110, 0.28, 0.028]} />
          <primitive object={mJacket} attach="material" />
        </mesh>
        {/* shirt show between lapels */}
        {store.shirt && (
          <mesh position={[0, 1.88, 0.158]} castShadow>
            <boxGeometry args={[0.065, 0.22, 0.018]} />
            <primitive object={mShirt} attach="material" />
          </mesh>
        )}

        {/* ── SHOULDERS (smooth caps) */}
        <mesh position={[-0.400, 1.88, 0.010]} castShadow>
          <sphereGeometry args={[0.120, 20, 16]} />
          <primitive object={mJacket} attach="material" />
        </mesh>
        <mesh position={[0.400, 1.88, 0.010]} castShadow>
          <sphereGeometry args={[0.120, 20, 16]} />
          <primitive object={mJacket} attach="material" />
        </mesh>

        {/* ── LEFT UPPER ARM */}
        <mesh position={[-0.490, 1.60, 0.008]} rotation={[0.08, 0, 0.10]} castShadow>
          <cylinderGeometry args={[0.100, 0.095, 0.62, 20]} />
          <primitive object={mJacket} attach="material" />
        </mesh>
        {/* ── RIGHT UPPER ARM */}
        <mesh position={[0.490, 1.60, 0.008]} rotation={[0.08, 0,-0.10]} castShadow>
          <cylinderGeometry args={[0.100, 0.095, 0.62, 20]} />
          <primitive object={mJacket} attach="material" />
        </mesh>

        {/* ── LEFT LOWER ARM (slight bend forward) */}
        <mesh position={[-0.505, 1.14, 0.038]} rotation={[0.16, 0, 0.06]} castShadow>
          <cylinderGeometry args={[0.090, 0.085, 0.52, 20]} />
          <primitive object={mJacket} attach="material" />
        </mesh>
        {/* ── RIGHT LOWER ARM */}
        <mesh position={[0.505, 1.14, 0.038]} rotation={[0.16, 0,-0.06]} castShadow>
          <cylinderGeometry args={[0.090, 0.085, 0.52, 20]} />
          <primitive object={mJacket} attach="material" />
        </mesh>

        {/* ── SHIRT CUFFS */}
        {store.shirt && <>
          <mesh position={[-0.520, 0.85, 0.058]} castShadow>
            <cylinderGeometry args={[0.068, 0.068, 0.10, 20]} />
            <primitive object={mShirt} attach="material" />
          </mesh>
          <mesh position={[0.520, 0.85, 0.058]} castShadow>
            <cylinderGeometry args={[0.068, 0.068, 0.10, 20]} />
            <primitive object={mShirt} attach="material" />
          </mesh>
        </>}

        {/* ── BUTTONS (2 default) */}
        {[1.60, 1.44].slice(0, store.buttonCount || 2).map((y, i) => (
          <mesh key={i} position={[0, y, 0.168]} rotation={[Math.PI/2, 0, 0]} castShadow>
            <cylinderGeometry args={[0.020, 0.020, 0.012, 14]} />
            <primitive object={mBtn} attach="material" />
          </mesh>
        ))}

        {/* ── POCKET SQUARE */}
        {store.pocketSquare && (
          <mesh position={[-0.232, 1.82, 0.168]} castShadow>
            <boxGeometry args={[0.075, 0.068, 0.012]} />
            <primitive object={mWhite} attach="material" />
          </mesh>
        )}

        {/* ── JACKET BOTTOM EDGE */}
        <mesh position={[0, 1.07, 0.018]} castShadow>
          <boxGeometry args={[0.70, 0.07, 0.305]} />
          <primitive object={mJacket} attach="material" />
        </mesh>

      </>}

      {/* ── BELT ─────────────────────────────────── */}
      {store.belt && <>
        <mesh position={[0, 1.005, 0.018]} castShadow>
          <boxGeometry args={[0.62, 0.058, 0.295]} />
          <primitive object={mBelt} attach="material" />
        </mesh>
        <mesh position={[0.02, 1.005, 0.160]} castShadow>
          <boxGeometry args={[0.075, 0.058, 0.018]} />
          <primitive object={mBuckle} attach="material" />
        </mesh>
      </>}

      {/* ── TROUSERS ─────────────────────────────── */}
      {store.pant && <>
        {/* waistband */}
        <mesh position={[0, 0.965, 0.012]} castShadow>
          <boxGeometry args={[0.60, 0.095, 0.285]} />
          <primitive object={mPant} attach="material" />
        </mesh>
        {/* LEFT LEG upper */}
        <mesh position={[-0.148, 0.56, 0.005]} castShadow>
          <boxGeometry args={[0.245, 0.72, 0.265]} />
          <primitive object={mPant} attach="material" />
        </mesh>
        {/* RIGHT LEG upper */}
        <mesh position={[0.148, 0.56, 0.005]} castShadow>
          <boxGeometry args={[0.245, 0.72, 0.265]} />
          <primitive object={mPant} attach="material" />
        </mesh>
        {/* LEFT LEG lower */}
        <mesh position={[-0.148, 0.02, 0.005]} castShadow>
          <boxGeometry args={[0.218, 0.68, 0.240]} />
          <primitive object={mPant} attach="material" />
        </mesh>
        {/* RIGHT LEG lower */}
        <mesh position={[0.148, 0.02, 0.005]} castShadow>
          <boxGeometry args={[0.218, 0.68, 0.240]} />
          <primitive object={mPant} attach="material" />
        </mesh>
        {/* front crease lines */}
        <mesh position={[-0.148, 0.28, 0.128]}>
          <boxGeometry args={[0.012, 1.32, 0.008]} />
          <primitive object={mShadow} attach="material" />
        </mesh>
        <mesh position={[0.148, 0.28, 0.128]}>
          <boxGeometry args={[0.012, 1.32, 0.008]} />
          <primitive object={mShadow} attach="material" />
        </mesh>
      </>}

      {/* ── SHOES ────────────────────────────────── */}
      {store.shoe && <>
        {/* LEFT shoe body */}
        <mesh position={[-0.148, -0.385, 0.045]} castShadow>
          <boxGeometry args={[0.185, 0.090, 0.370]} />
          <primitive object={mShoe} attach="material" />
        </mesh>
        {/* LEFT toe cap (rounded front) */}
        <mesh position={[-0.148, -0.378, 0.218]} castShadow>
          <sphereGeometry args={[0.098, 18, 10, 0, Math.PI*2, 0, Math.PI*0.52]} />
          <primitive object={mShoe} attach="material" />
        </mesh>
        {/* LEFT heel */}
        <mesh position={[-0.148, -0.408, -0.148]} castShadow>
          <boxGeometry args={[0.165, 0.065, 0.090]} />
          <primitive object={mShoe} attach="material" />
        </mesh>
        {/* LEFT sole */}
        <mesh position={[-0.148, -0.432, 0.040]} castShadow>
          <boxGeometry args={[0.192, 0.018, 0.380]} />
          <primitive object={mSole} attach="material" />
        </mesh>

        {/* RIGHT shoe body */}
        <mesh position={[0.148, -0.385, 0.045]} castShadow>
          <boxGeometry args={[0.185, 0.090, 0.370]} />
          <primitive object={mShoe} attach="material" />
        </mesh>
        {/* RIGHT toe cap */}
        <mesh position={[0.148, -0.378, 0.218]} castShadow>
          <sphereGeometry args={[0.098, 18, 10, 0, Math.PI*2, 0, Math.PI*0.52]} />
          <primitive object={mShoe} attach="material" />
        </mesh>
        {/* RIGHT heel */}
        <mesh position={[0.148, -0.408, -0.148]} castShadow>
          <boxGeometry args={[0.165, 0.065, 0.090]} />
          <primitive object={mShoe} attach="material" />
        </mesh>
        {/* RIGHT sole */}
        <mesh position={[0.148, -0.432, 0.040]} castShadow>
          <boxGeometry args={[0.192, 0.018, 0.380]} />
          <primitive object={mSole} attach="material" />
        </mesh>
      </>}

    </group>
  )
}

export default function SuitModel3D() {
  return (
    <Canvas
      camera={{ position: [0, 1.1, 3.6], fov: 44 }}
      style={{ width: '100%', height: '100%' }}
      shadows
      gl={{ antialias: true, alpha: true }}
    >
      <color attach="background" args={['#b8c8d0']} />

      {/* Lighting — warm key, cool fill */}
      <ambientLight intensity={0.65} />
      <directionalLight
        position={[3, 7, 5]} intensity={1.6} castShadow
        shadow-mapSize-width={2048} shadow-mapSize-height={2048}
        shadow-camera-near={0.5} shadow-camera-far={30}
        shadow-camera-left={-3} shadow-camera-right={3}
        shadow-camera-top={4} shadow-camera-bottom={-4}
      />
      <directionalLight position={[-4, 3, -2]} intensity={0.40} color="#c8ddf0" />
      <pointLight position={[0, 3.5, 1.5]} intensity={0.35} color="#fff8ee" />

      <SuitFigure />

      <ContactShadows
        position={[0, -0.585, 0]}
        opacity={0.45} scale={3} blur={2.2} far={1.0}
      />

      <OrbitControls
        enablePan={false}
        minDistance={2.0} maxDistance={6.5}
        maxPolarAngle={Math.PI / 1.65}
        minPolarAngle={Math.PI / 6}
        target={[0, 0.85, 0]}
      />
    </Canvas>
  )
}
