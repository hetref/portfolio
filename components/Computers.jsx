"use client";

import React, { Suspense, useEffect, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Preload } from "@react-three/drei";
import ModelComputer from "./ModelComputer";

const ComputersCanvas = () => {
  const containerRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [isInView, setIsInView] = useState(true);
  const [isReady, setIsReady] = useState(false);
  const [canvasKey, setCanvasKey] = useState(0);

  useEffect(() => {
    try {
      const mediaQuery = window.matchMedia("(max-width: 500px)");
      setIsMobile(mediaQuery.matches);

      const handleMediaQueryChange = (event) => {
        try {
          setIsMobile(event.matches);
        } catch (error) {
          console.error("Error in handleMediaQueryChange:", error);
        }
      };

      mediaQuery.addEventListener("change", handleMediaQueryChange);
      return () => {
        try {
          mediaQuery.removeEventListener("change", handleMediaQueryChange);
        } catch (error) {
          console.error("Error removing media query listener:", error);
        }
      };
    } catch (error) {
      console.error("Error in Computers useEffect:", error);
      setHasError(true);
    }
  }, []);

  // Pause 60fps WebGL rendering when Hero scrolls offscreen
  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsInView(entry.isIntersecting),
      { rootMargin: "150px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  if (hasError) {
    console.error("Computers component encountered an error and is showing fallback UI");
  }

  return (
    <div
      ref={containerRef}
      className={`w-full h-full transition-opacity duration-700 ease-out ${
        isReady ? "opacity-100" : "opacity-0"
      }`}
    >
      <Suspense fallback={null}>
        <Canvas
          key={canvasKey}
          frameloop={isInView ? "always" : "demand"}
          shadows
          dpr={[1, 1.5]}
          camera={{ position: [24, 3, 20], fov: 25 }}
          gl={{ powerPreference: "high-performance", antialias: false, alpha: true }}
          style={{ background: "transparent" }}
          className="z-1"
          onError={(error) => {
            console.error("Canvas error:", error);
            setHasError(true);
          }}
          onCreated={({ gl }) => {
            try {
              const canvas = gl.domElement;
              try { gl.setClearColor(0x000000, 0); } catch {}
              setIsReady(true);
              const handleLost = (event) => {
                try {
                  event.preventDefault();
                } catch {}
                console.warn("WebGL context lost, remounting canvas");
                setCanvasKey((k) => k + 1);
              };
              const handleRestored = () => {
                console.log("WebGL context restored, remounting canvas");
                setCanvasKey((k) => k + 1);
              };
              canvas.addEventListener("webglcontextlost", handleLost, false);
              canvas.addEventListener("webglcontextrestored", handleRestored, false);
            } catch (error) {
              console.error("Error in Canvas onCreated:", error);
            }
          }}
        >
          <OrbitControls
            autoRotate
            enableZoom={false}
            maxPolarAngle={Math.PI / 2}
            minPolarAngle={Math.PI / 2}
          />
          <ModelComputer isMobile={isMobile} />
          <Preload all />
        </Canvas>
      </Suspense>
    </div>
  );
};

export default ComputersCanvas;