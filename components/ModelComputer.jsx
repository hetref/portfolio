"use client";

import { useGLTF } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

try {
  useGLTF.preload("/desktop_pc/scene.gltf");
} catch (error) {
  console.error("Error preloading 3D model:", error);
}

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smoothstep = (t) => t * t * (3 - 2 * t);

const ModelComputer = ({ isMobile = false, motionRef }) => {
  const [mounted, setMounted] = useState(false);
  const [hasError, setHasError] = useState(false);

  const stageGroupRef = useRef(null);
  const tiltGroupRef = useRef(null);
  const spinGroupRef = useRef(null);
  const idleSpinRef = useRef(0);

  const computer = useGLTF("/desktop_pc/scene.gltf");

  // Compute the true geometric center and horizontal/vertical footprint of the model
  const { centerOffset, modelWidth, modelHeight } = useMemo(() => {
    if (!computer?.scene) {
      return { centerOffset: [0, 0, 0], modelWidth: 12, modelHeight: 6 };
    }
    const box = new THREE.Box3().setFromObject(computer.scene);
    const center = new THREE.Vector3();
    const size = new THREE.Vector3();
    box.getCenter(center).sub(computer.scene.position);
    box.getSize(size);

    const renderedScale = 0.8;
    const avgHoriz =
      ((Math.max(size.x, size.z) + Math.hypot(size.x, size.z)) * 0.5) * renderedScale;

    return {
      centerOffset: [-center.x, -center.y, -center.z],
      modelWidth: Math.max(avgHoriz, 1),
      modelHeight: Math.max(size.y * renderedScale, 1),
    };
  }, [computer]);

  useEffect(() => {
    try {
      setMounted(true);
    } catch (error) {
      console.error("Error in ModelComputer useEffect:", error);
    }
  }, []);

  // Error boundary for rendering errors
  useEffect(() => {
    const handleError = (error) => {
      console.error("Error in ModelComputer rendering:", error);
      setHasError(true);
    };

    window.addEventListener("error", handleError);
    return () => window.removeEventListener("error", handleError);
  }, []);

  useFrame((state, delta) => {
    const stageGroup = stageGroupRef.current;
    const tiltGroup = tiltGroupRef.current;
    const spinGroup = spinGroupRef.current;
    if (!stageGroup || !tiltGroup || !spinGroup) return;

    const dt = Math.min(delta, 0.05);
    idleSpinRef.current += dt * 0.22;

    const width = state.size.width;
    const isNarrow = width < 640 || isMobile;
    const isTablet = !isNarrow && width < 1024;

    // Responsive scale and vertical anchors: Hero behind title -> 80% width centered behind "ABOUT ME"
    const heroScale = isNarrow ? 0.58 : isTablet ? 0.78 : 1.0;
    const widthFitScale = (state.viewport.width * 0.8) / modelWidth;
    const heightFitScale = (state.viewport.height * 0.78) / modelHeight;
    const aboutScale = Math.max(0.45, Math.min(widthFitScale, heightFitScale, 1.5));
    const heroY = isNarrow ? -0.55 : isTablet ? -0.5 : -0.45;
    const aboutY = 0;

    const p1 = clamp01(motionRef?.current?.heroToAbout ?? 0);
    const p2 = clamp01(motionRef?.current?.aboutZoom ?? 0);

    const e1 = smoothstep(p1);
    const sub2 = clamp01(p2 / 0.48);
    const e2 = sub2 * sub2;

    const floatY = Math.sin(state.clock.elapsedTime * 1.25) * 0.06;

    const targetX = 0;
    const targetY = lerp(heroY, aboutY, e1) - e2 * (isNarrow ? 1.4 : 1.8);
    const targetScale = lerp(heroScale, aboutScale, e1) * (1 + e2 * 0.35);

    // Subtle viewing pitch on outer tiltGroup while inner spinGroup rotates purely upright around Y
    const targetTiltX = lerp(0.14, 0.16, e1) + e2 * 0.08;
    const targetSpinY = idleSpinRef.current + e1 * 1.65 + e2 * 1.25;

    const dampFactor = 8;
    stageGroup.position.x = THREE.MathUtils.damp(stageGroup.position.x, targetX, dampFactor, dt);
    stageGroup.position.y = THREE.MathUtils.damp(stageGroup.position.y, targetY + floatY, dampFactor, dt);

    const nextScale = THREE.MathUtils.damp(stageGroup.scale.x, targetScale, dampFactor, dt);
    stageGroup.scale.setScalar(nextScale);

    tiltGroup.rotation.x = THREE.MathUtils.damp(tiltGroup.rotation.x, targetTiltX, dampFactor, dt);
    spinGroup.rotation.y = THREE.MathUtils.damp(spinGroup.rotation.y, targetSpinY, dampFactor, dt);
  });

  if (!mounted) return null;

  if (hasError) {
    console.error("ModelComputer encountered an error loading the 3D model");
    return null;
  }

  try {
    return (
      <group ref={stageGroupRef} position={[0, isMobile ? -0.55 : -0.45, 0]} scale={isMobile ? 0.58 : 1}>
        <group ref={tiltGroupRef} rotation={[0.14, 0, 0]}>
          <group ref={spinGroupRef}>
            <hemisphereLight intensity={10} groundColor="black" />
            <spotLight
              position={[-10, 10, 10]}
              angle={0.5}
              penumbra={1}
              intensity={1}
              castShadow
              shadow-mapSize={1024}
            />
            <pointLight intensity={1} />
            <group scale={0.8} rotation={[0, -1.676, 0]}>
              <primitive object={computer.scene} position={centerOffset} />
            </group>
          </group>
        </group>
      </group>
    );
  } catch (error) {
    console.error("Error rendering ModelComputer:", error);
    setHasError(true);
    return null;
  }
};

export default ModelComputer;