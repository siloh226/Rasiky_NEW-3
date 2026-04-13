"use client";

import React, { Suspense, useRef, useState, useEffect } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls, useGLTF, Environment, ContactShadows, Html, PerspectiveCamera } from "@react-three/drei";
import * as THREE from "three";
import { motion, AnimatePresence } from "framer-motion";

function Model({ url }: { url: string }) {
  const { scene } = useGLTF(url);

  useEffect(() => {
    scene.traverse((child) => {
      if ((child as THREE.Mesh).isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
  }, [scene]);

  return (
    <primitive 
      object={scene} 
      scale={1.2} // Slightly smaller for better focus
      position={[0, -0.8, 0]} 
    />
  );
}

function Scene({ idle, onInteract }: { idle: boolean, onInteract: () => void }) {
  const controlsRef = useRef<any>(null);

  useFrame((state, delta) => {
    if (idle && controlsRef.current) {
      controlsRef.current.autoRotate = true;
      controlsRef.current.autoRotateSpeed = 0.4;
    } else if (controlsRef.current) {
      controlsRef.current.autoRotate = false;
    }
  });

  return (
    <>
      <PerspectiveCamera makeDefault position={[6, 4, 10]} />
      <OrbitControls 
        ref={controlsRef}
        enableDamping
        dampingFactor={0.05}
        minDistance={6}
        maxDistance={14}
        onStart={onInteract}
        target={[0, 0, 0]} // Absolute center focus
      />
      
      <ambientLight intensity={0.6} />
      <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1.2} castShadow />
      <pointLight position={[-10, -10, -10]} intensity={0.5} />
      
      <Suspense fallback={<Html center className="text-muted-foreground font-bold uppercase tracking-widest text-[10px]">Loading Experience...</Html>}>
        <Model url="/models/kitchen.glb" />
      </Suspense>

      <ContactShadows position={[0, -0.8, 0]} opacity={0.3} scale={15} blur={2.5} far={4} />
      <Environment preset="studio" />
    </>
  );
}

export default function KitchenExplorer() {
  const [isIdle, setIsIdle] = useState(true);
  const idleTimer = useRef<NodeJS.Timeout>(null);

  const handleInteraction = () => {
    setIsIdle(false);
    if (idleTimer.current) clearTimeout(idleTimer.current);
    idleTimer.current = setTimeout(() => {
      setIsIdle(true);
    }, 5000); // RE-centered timing
  };

  return (
    <div className="w-full h-[550px] md:h-[650px] bg-secondary/10 rounded-[2.5rem] border border-border/5 text-center relative overflow-hidden group">
      
      <Canvas shadows dpr={[1, 2]}>
        <Scene idle={isIdle} onInteract={handleInteraction} />
      </Canvas>

      {/* Decorative HUD - Minimal */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-4 pointer-events-none opacity-20 group-hover:opacity-60 transition-opacity">
        <div className="flex items-center gap-2">
           <div className="w-1 h-1 bg-foreground rounded-full" />
           <span className="text-[8px] font-bold uppercase tracking-[0.3em] text-foreground">Interactive Orbit</span>
        </div>
      </div>
    </div>
  );
}
