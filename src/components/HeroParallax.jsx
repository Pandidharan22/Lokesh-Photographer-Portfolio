import React, { useRef, useState, useEffect, Suspense } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";

// Import assets
import backgroundImg from "../assets/background.png";
import gopuramImg from "../assets/gopuram.png";
import foregroundImg from "../assets/foreground.png";

/**
 * ParallaxLayer Component
 * Creates a single textured plane that responds to mouse movement and scroll
 */
/**
 * ParallaxLayer Component
 * Creates a single textured plane that responds to mouse movement and scroll
 */
function ParallaxLayer({ texture, z, speed, mouseInfluence, isCover = false, offsetX = 0, offsetY = 0 }) {
  const meshRef = useRef();
  const { viewport } = useThree();

  // Calculate scale to cover viewport while maintaining aspect ratio
  const imageAspect = texture.image ? texture.image.width / texture.image.height : 1;
  const viewportAspect = viewport.width / viewport.height;
  
  let width, height;
  
  if (isCover) {
    // For background - ensure it ALWAYS covers width and height
    // Calculate both dimensions and use whichever is larger
    const widthBasedHeight = (viewport.width * 1.5) / imageAspect;
    const heightBasedWidth = (viewport.height * 1.5) * imageAspect;
    
    // Use whichever gives us MORE coverage
    if (widthBasedHeight >= viewport.height * 1.5) {
      width = viewport.width * 1.5;
      height = widthBasedHeight;
    } else {
      width = heightBasedWidth;
      height = viewport.height * 1.5;
    }
  } else {
    // For other layers - maintain aspect with minimal overflow
    if (viewportAspect > imageAspect) {
      width = viewport.width * 1.1;
      height = width / imageAspect;
    } else {
      height = viewport.height * 1.1;
      width = height * imageAspect;
    }
  }

  useFrame((state) => {
    if (!meshRef.current) return;

    // Mouse parallax effect - reduced influence
    const mouseX = state.mouse.x * mouseInfluence * 0.5;
    const mouseY = state.mouse.y * mouseInfluence * 0.5;

    // Smooth interpolation for mouse movement, add static offset
    meshRef.current.position.x = THREE.MathUtils.lerp(
      meshRef.current.position.x,
      mouseX + offsetX,
      0.05
    );
    meshRef.current.position.y = THREE.MathUtils.lerp(
      meshRef.current.position.y,
      mouseY + offsetY,
      0.05
    );
  });

  return (
    <mesh ref={meshRef} position={[offsetX, offsetY, z]}>
      <planeGeometry args={[width, height]} />
      <meshBasicMaterial 
        map={texture} 
        transparent 
        opacity={1}
        depthWrite={false}
      />
    </mesh>
  );
}

/**
 * ParallaxScene Component
 * Manages all parallax layers and camera
 */
function ParallaxScene() {
  const { viewport } = useThree();
  
  // Load all textures
  const [background, gopuram, foreground] = useTexture([
    backgroundImg,
    gopuramImg,
    foregroundImg,
  ]);

  // Detect mobile based on viewport width
  const isMobile = viewport.width < 6;
  
  // Adjust offsets for mobile - center everything and reduce vertical offset
  const foregroundOffsetX = isMobile ? 0 : -0.5;
  const foregroundOffsetY = isMobile ? 0.5 : 2.0;
  const gopuramOffsetX = isMobile ? 0.6 : 0.5;
  const gopuramOffsetY = isMobile ? -1.5 : 0;
  return (
    <>
      {/* Background layer - slowest movement, furthest back, ALWAYS covers entire viewport */}
      <ParallaxLayer texture={background} z={-5} speed={0.3} mouseInfluence={0.3} isCover={true} />
      
      {/* Foreground layer - moved back but still in front of gopuram, shifted and covers full viewport */}
      <ParallaxLayer 
        texture={foreground} 
        z={-2.5} 
        speed={1} 
        mouseInfluence={isMobile ? 0.8 : 1.4} 
        isCover={true} 
        offsetX={foregroundOffsetX} 
        offsetY={foregroundOffsetY} 
      />
      
      {/* Middle layer (gopuram) - medium movement */}
      <ParallaxLayer 
        texture={gopuram} 
        z={-3} 
        speed={0.5} 
        mouseInfluence={isMobile ? 0.6 : 1} 
        isCover={false} 
        offsetX={gopuramOffsetX}
        offsetY={gopuramOffsetY} 
      />
    </>
  );
}

/**
 * LoadingFallback Component
 * Shows while textures are loading
 */
function LoadingFallback() {
  return (
    <mesh>
      <planeGeometry args={[10, 10]} />
      <meshBasicMaterial color="#000000" />
    </mesh>
  );
}

/**
 * HeroParallax Component
 * Main hero section with Three.js Canvas or fallback
 */
export default function HeroParallax() {
  const [supportsWebGL, setSupportsWebGL] = useState(true);

  useEffect(() => {
    // Check for WebGL support
    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
      if (!gl) {
        setSupportsWebGL(false);
      }
    } catch (e) {
      setSupportsWebGL(false);
    }
  }, []);

  // Fallback for devices without WebGL
  if (!supportsWebGL) {
    return (
      <div className="w-full relative overflow-hidden bg-black">
        <div className="w-full fullscreen-hero relative">
          <img
            src={gopuramImg}
            alt="Tiruttani temple"
            className="absolute inset-0 object-cover w-full h-full"
          />
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="text-center">
              <h1 id= "hero-text" className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-wide text-white drop-shadow-lg">
                LOKESH
              </h1>
              <p id= "hero-text" className="mt-3 text-lg md:text-xl text-gray-200">
                Wedding Photographer & Editor
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Three.js Canvas with parallax
  return (
    <div className="w-full relative overflow-hidden bg-black">
      <div className="w-full fullscreen-hero relative">
        <Canvas
          camera={{ position: [0, 0, 10], fov: 50, near: 0.1, far: 1000 }}
          dpr={[1, 2]} // Limit device pixel ratio for performance
          style={{ position: "absolute", inset: 0 }}
          gl={{ alpha: false, antialias: true }}
        >
          <color attach="background" args={["#000000"]} />
          <Suspense fallback={<LoadingFallback />}>
            <ParallaxScene />
          </Suspense>
        </Canvas>

        {/* Title overlay */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
          <div className="text-center fade-in-text">
            <h1 
              id="hero-title"
              className="text-5xl md:text-7xl lg:text-8xl tracking-wide drop-shadow-2xl"
              style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 800 }}
            >
              LOKESH
            </h1>
            <p 
              id="hero-subtitle"
              className="mt-3 text-lg md:text-3xl drop-shadow-5xl"
              style={{ fontFamily: 'Montserrat, sans-serif', fontWeight: 500 }}
            >
              Wedding Photographer & Editor
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
