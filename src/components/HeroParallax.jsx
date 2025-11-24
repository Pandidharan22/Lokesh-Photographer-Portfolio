import { useRef, useState, useEffect, Suspense } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";

/**
 * HeroParallax Component
 * 
 * Full-viewport hero section with Three.js parallax effect.
 * 
 * Architecture:
 * - Uses React Three Fiber for 3D rendering
 * - Three layered images: background, gopuram (temple), foreground
 * - Mouse movement creates parallax effect
 * - Each layer moves at different speeds for depth perception
 * - Responsive design with mobile-specific offsets
 * - WebGL detection with fallback for unsupported devices
 * 
 * Layers (back to front):
 * 1. Background (-5 z-index) - Slowest movement, full coverage
 * 2. Gopuram/Temple (-3 z-index) - Medium movement
 * 3. Foreground (-2.5 z-index) - Fastest movement, full coverage
 * 
 * @component
 */

// ===== ASSET IMPORTS =====
import backgroundImg from "../assets/background.png";
import gopuramImg from "../assets/gopuram.png";
import foregroundImg from "../assets/foreground.png";

/**
 * ParallaxLayer Component
 * 
 * Creates a single textured plane that responds to mouse movement.
 * Layers are positioned at different Z depths to create parallax effect.
 * 
 * @param {Object} texture - THREE.js texture loaded from image
 * @param {number} z - Z-position (depth) of the layer
 * @param {number} speed - Movement speed multiplier (unused but kept for future use)
 * @param {number} mouseInfluence - How much mouse movement affects this layer
 * @param {boolean} isCover - Whether layer should cover entire viewport
 * @param {number} offsetX - Horizontal offset from center
 * @param {number} offsetY - Vertical offset from center
 */
function ParallaxLayer({ texture, z, speed, mouseInfluence, isCover = false, offsetX = 0, offsetY = 0 }) {
  const meshRef = useRef();
  const { viewport } = useThree();

  /**
   * Calculate Scale for Viewport Coverage
   * Ensures images properly cover the viewport based on aspect ratios
   */
  const imageAspect = texture.image ? texture.image.width / texture.image.height : 1;
  const viewportAspect = viewport.width / viewport.height;
  
  let width, height;
  
  if (isCover) {
    // For background/foreground - ensure FULL coverage with 1.5x multiplier
    // Calculate both possible dimensions and use whichever provides more coverage
    const widthBasedHeight = (viewport.width * 1.5) / imageAspect;
    const heightBasedWidth = (viewport.height * 1.5) * imageAspect;
    
    if (widthBasedHeight >= viewport.height * 1.5) {
      width = viewport.width * 1.5;
      height = widthBasedHeight;
    } else {
      width = heightBasedWidth;
      height = viewport.height * 1.5;
    }
  } else {
    // For middle layer (gopuram) - maintain aspect with minimal overflow (1.1x)
    if (viewportAspect > imageAspect) {
      width = viewport.width * 1.1;
      height = width / imageAspect;
    } else {
      height = viewport.height * 1.1;
      width = height * imageAspect;
    }
  }

  /**
   * Animation Frame Loop
   * Smoothly interpolates layer position based on mouse movement
   * Uses lerp (linear interpolation) for smooth motion
   */
  useFrame((state) => {
    if (!meshRef.current) return;

    // Calculate mouse-based parallax offset (reduced by 0.5 for subtlety)
    const mouseX = state.mouse.x * mouseInfluence * 0.5;
    const mouseY = state.mouse.y * mouseInfluence * 0.5;

    // Smooth interpolation: 5% toward target each frame
    // Combines mouse position with static offset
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
        depthWrite={false} // Prevents z-fighting between layers
      />
    </mesh>
  );
}

/**
 * ParallaxScene Component
 * 
 * Manages all three parallax layers and their positioning.
 * Handles mobile detection and applies appropriate offsets.
 * 
 * Layer Configuration:
 * - Background: Full coverage, minimal mouse influence (0.3)
 * - Gopuram: Medium size, medium mouse influence (0.6-1.0)
 * - Foreground: Full coverage, high mouse influence (0.8-1.4)
 */
function ParallaxScene() {
  const { viewport } = useThree();
  
  // Load all textures in parallel for better performance
  const [background, gopuram, foreground] = useTexture([
    backgroundImg,
    gopuramImg,
    foregroundImg,
  ]);

  // Mobile detection based on viewport width (< 6 units ≈ mobile devices)
  const isMobile = viewport.width < 6;
  
  /**
   * Responsive Offsets
   * Mobile devices get centered, simpler positioning
   * Desktop gets more dramatic offsets for visual interest
   */
  const foregroundOffsetX = isMobile ? 0 : -0.5;     // Center on mobile, left on desktop
  const foregroundOffsetY = isMobile ? 0.5 : 2.0;    // Slight up on mobile, more up on desktop
  const gopuramOffsetX = isMobile ? 0.6 : 0.5;       // Slight right on both
  const gopuramOffsetY = isMobile ? -1.5 : 0;        // Down on mobile, centered on desktop
  
  return (
    <>
      {/* BACKGROUND LAYER - Slowest movement, provides base scene */}
      <ParallaxLayer 
        texture={background} 
        z={-5} 
        speed={0.3} 
        mouseInfluence={0.3} 
        isCover={true} 
      />
      
      {/* FOREGROUND LAYER - Fastest movement, creates depth */}
      {/* Positioned in front of gopuram for layering effect */}
      <ParallaxLayer 
        texture={foreground} 
        z={-2.5} 
        speed={1} 
        mouseInfluence={isMobile ? 0.8 : 1.4} 
        isCover={true} 
        offsetX={foregroundOffsetX} 
        offsetY={foregroundOffsetY} 
      />
      
      {/* GOPURAM (TEMPLE) LAYER - Middle movement, focal point */}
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
 * 
 * Simple black plane shown while textures are loading.
 * Provides seamless transition without white flash.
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
 * HeroParallax Main Component
 * 
 * Entry point for the hero section.
 * Handles WebGL detection and provides fallback for unsupported devices.
 * 
 * @component
 */
export default function HeroParallax() {
  const [supportsWebGL, setSupportsWebGL] = useState(true);

  /**
   * WebGL Support Detection
   * Checks if user's browser/device supports WebGL rendering
   * Falls back to static image if not supported
   */
  useEffect(() => {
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

  /**
   * Fallback UI for Non-WebGL Devices
   * Shows static gopuram image with text overlay
   */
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
              <h1 id="hero-text" className="text-5xl md:text-7xl lg:text-8xl font-extrabold tracking-wide text-white drop-shadow-lg">
                LOKESH
              </h1>
              <p id="hero-text" className="mt-3 text-lg md:text-xl text-gray-200">
                Wedding Photographer & Editor
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  /**
   * Main Three.js Canvas Render
   * Renders 3D parallax scene with text overlay
   */
  return (
    <div className="w-full relative overflow-hidden bg-black">
      <div className="w-full fullscreen-hero relative">
        {/* Three.js Canvas Configuration */}
        <Canvas
          camera={{ position: [0, 0, 10], fov: 50, near: 0.1, far: 1000 }}
          dpr={[1, 2]} // Limit device pixel ratio: min 1x, max 2x (performance optimization)
          style={{ position: "absolute", inset: 0 }}
          gl={{ alpha: false, antialias: true }} // Black background, smooth edges
        >
          <color attach="background" args={["#000000"]} />
          {/* Suspense handles loading state while textures load */}
          <Suspense fallback={<LoadingFallback />}>
            <ParallaxScene />
          </Suspense>
        </Canvas>

        {/* Text Overlay - Always visible on top of 3D scene */}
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
