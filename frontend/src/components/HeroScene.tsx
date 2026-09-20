import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { 
  Box, 
  FileCode2, 
  Share2, 
  Users2, 
  Code2, 
  ShoppingCart, 
  Home 
} from 'lucide-react';

interface TechBadge {
  id: string;
  name: string;
  icon: React.ReactNode;
  positionClass: string;
  delay: string;
}

const techBadges: TechBadge[] = [
  {
    id: 'blockchain',
    name: 'Blockchain',
    icon: <Box className="w-5 h-5 text-[#8C2B32]" />,
    positionClass: 'top-[2%] left-[50%] -translate-x-1/2',
    delay: '0s',
  },
  {
    id: 'solidity-left',
    name: 'Solidity',
    icon: <FileCode2 className="w-5 h-5 text-[#8C2B32]" />,
    positionClass: 'top-[15%] left-[2%] sm:left-[10%]',
    delay: '0.4s',
  },
  {
    id: 'dapp',
    name: 'DApp',
    icon: <Share2 className="w-5 h-5 text-[#8C2B32]" />,
    positionClass: 'top-[14%] right-[2%] sm:right-[8%]',
    delay: '0.8s',
  },
  {
    id: 'mlm',
    name: 'MLM',
    icon: <Users2 className="w-5 h-5 text-[#8C2B32]" />,
    positionClass: 'top-[48%] left-[0%] sm:left-[2%]',
    delay: '1.2s',
  },
  {
    id: 'ecommerce',
    name: 'E-commerce',
    icon: <ShoppingCart className="w-5 h-5 text-[#8C2B32]" />,
    positionClass: 'top-[46%] right-[0%] sm:right-[2%]',
    delay: '1.6s',
  },
  {
    id: 'fullstack',
    name: 'Full Stack',
    icon: <Code2 className="w-5 h-5 text-[#8C2B32]" />,
    positionClass: 'bottom-[4%] left-[24%] sm:left-[36%]',
    delay: '2.0s',
  },
  {
    id: 'realestate',
    name: 'Real Estate',
    icon: <Home className="w-5 h-5 text-[#8C2B32]" />,
    positionClass: 'bottom-[8%] right-[4%] sm:right-[10%]',
    delay: '2.4s',
  },
];

export const HeroScene: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Check prefers-reduced-motion
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const width = container.clientWidth || 500;
    const height = container.clientHeight || 500;

    // Scene setup
    const scene = new THREE.Scene();

    // Camera setup
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 1000);
    camera.position.set(0, 0, 8.5);

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    container.appendChild(renderer.domElement);

    // Studio Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.8);
    scene.add(ambientLight);

    const mainLight = new THREE.DirectionalLight(0xfff5f0, 2.5);
    mainLight.position.set(5, 8, 7);
    scene.add(mainLight);

    const rimLight = new THREE.DirectionalLight(0xa53540, 3.0);
    rimLight.position.set(-6, -4, -3);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0x0f172a, 1.2);
    fillLight.position.set(0, -6, 5);
    scene.add(fillLight);

    // Central Robot / Planet Group
    const centralGroup = new THREE.Group();
    scene.add(centralGroup);

    // 1. Central Sphere (Planet Body in Burgundy satin)
    const sphereGeo = new THREE.SphereGeometry(1.6, 64, 64);
    const sphereMat = new THREE.MeshPhysicalMaterial({
      color: 0x8C2B32,
      roughness: 0.28,
      metalness: 0.18,
      clearcoat: 0.8,
      clearcoatRoughness: 0.15,
      reflectivity: 0.9,
    });
    const centralSphere = new THREE.Mesh(sphereGeo, sphereMat);
    centralGroup.add(centralSphere);

    // Planet spots / craters (white/cream subtle discs)
    const spotsGroup = new THREE.Group();
    const spotMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.3,
      metalness: 0.1,
    });

    const spotConfigs = [
      { pos: [-0.7, 0.5, 1.3], scale: 0.24 },
      { pos: [0.6, -0.4, 1.4], scale: 0.18 },
      { pos: [-0.3, -0.8, 1.3], scale: 0.22 },
      { pos: [0.9, 0.6, 1.1], scale: 0.16 },
      { pos: [0.1, 1.0, 1.2], scale: 0.14 },
    ];

    spotConfigs.forEach((cfg) => {
      const spotGeo = new THREE.SphereGeometry(cfg.scale, 24, 24);
      const spotMesh = new THREE.Mesh(spotGeo, spotMat);
      spotMesh.position.set(cfg.pos[0], cfg.pos[1], cfg.pos[2]);
      spotsGroup.add(spotMesh);
    });
    centralGroup.add(spotsGroup);

    // 2. Ladybug Head & Antennae in Navy
    const headGroup = new THREE.Group();
    headGroup.position.set(0.9, 1.1, 0.4);

    const headGeo = new THREE.SphereGeometry(0.55, 32, 32);
    const headMat = new THREE.MeshStandardMaterial({
      color: 0x0F172A,
      roughness: 0.3,
      metalness: 0.3,
    });
    const headMesh = new THREE.Mesh(headGeo, headMat);
    headGroup.add(headMesh);

    // Eyes
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const eye1 = new THREE.Mesh(new THREE.SphereGeometry(0.08, 16, 16), eyeMat);
    eye1.position.set(0.2, 0.18, 0.45);
    const eye2 = new THREE.Mesh(new THREE.SphereGeometry(0.08, 16, 16), eyeMat);
    eye2.position.set(0.42, 0.14, 0.28);
    headGroup.add(eye1, eye2);

    // Antennae (curves with round tips)
    const curve1 = new THREE.CubicBezierCurve3(
      new THREE.Vector3(0.1, 0.4, 0.2),
      new THREE.Vector3(0.1, 0.8, 0.3),
      new THREE.Vector3(0.05, 1.0, 0.4),
      new THREE.Vector3(-0.1, 1.2, 0.5)
    );
    const ant1Geo = new THREE.TubeGeometry(curve1, 20, 0.03, 8, false);
    const ant1Mesh = new THREE.Mesh(ant1Geo, headMat);
    const tip1 = new THREE.Mesh(new THREE.SphereGeometry(0.09, 16, 16), headMat);
    tip1.position.set(-0.1, 1.2, 0.5);
    headGroup.add(ant1Mesh, tip1);

    const curve2 = new THREE.CubicBezierCurve3(
      new THREE.Vector3(0.3, 0.35, 0.1),
      new THREE.Vector3(0.5, 0.75, 0.2),
      new THREE.Vector3(0.65, 0.95, 0.25),
      new THREE.Vector3(0.85, 1.15, 0.3)
    );
    const ant2Geo = new THREE.TubeGeometry(curve2, 20, 0.03, 8, false);
    const ant2Mesh = new THREE.Mesh(ant2Geo, headMat);
    const tip2 = new THREE.Mesh(new THREE.SphereGeometry(0.09, 16, 16), headMat);
    tip2.position.set(0.85, 1.15, 0.3);
    headGroup.add(ant2Mesh, tip2);

    centralGroup.add(headGroup);

    // 3. Orbit Ring (Smooth Torus tilted in 3D)
    const ringGeo = new THREE.TorusGeometry(2.35, 0.075, 24, 100);
    const ringMat = new THREE.MeshStandardMaterial({
      color: 0x9B2C38,
      roughness: 0.2,
      metalness: 0.4,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI * 0.42;
    ring.rotation.y = -Math.PI * 0.15;
    ring.scale.set(1.0, 1.0, 0.35);
    centralGroup.add(ring);

    // 4. Floating Satellites (Spheres and Rounded Cubes)
    const floatingGroup = new THREE.Group();
    scene.add(floatingGroup);

    // Burgundy / blush floating spheres
    const floatSpheresData = [
      { pos: [-2.6, 1.8, -0.5], size: 0.32, color: 0x8C2B32, speed: 1.1 },
      { pos: [2.5, -1.9, 0.8], size: 0.24, color: 0xE8B8BE, speed: 0.9 },
      { pos: [-2.3, -2.1, 0.3], size: 0.28, color: 0xF2D6DC, speed: 1.3 },
      { pos: [2.8, 1.6, -1.2], size: 0.36, color: 0x0F172A, speed: 0.8 },
      { pos: [0.3, -2.7, 0.5], size: 0.18, color: 0x8C2B32, speed: 1.2 },
    ];

    const floatMeshes: { mesh: THREE.Mesh; initialY: number; speed: number }[] = [];

    floatSpheresData.forEach((d) => {
      const geo = new THREE.SphereGeometry(d.size, 32, 32);
      const mat = new THREE.MeshStandardMaterial({
        color: d.color,
        roughness: 0.25,
        metalness: 0.2,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(d.pos[0], d.pos[1], d.pos[2]);
      floatingGroup.add(mesh);
      floatMeshes.push({ mesh, initialY: d.pos[1], speed: d.speed });
    });

    // Floating cubes
    const cubeMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.2,
      metalness: 0.1,
    });
    const cube1 = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.3, 0.3), cubeMat);
    cube1.position.set(-2.0, 0.2, 1.2);
    floatingGroup.add(cube1);
    floatMeshes.push({ mesh: cube1, initialY: 0.2, speed: 1.0 });

    const cube2 = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.24, 0.24), cubeMat);
    cube2.position.set(2.2, 0.6, -0.4);
    floatingGroup.add(cube2);
    floatMeshes.push({ mesh: cube2, initialY: 0.6, speed: 1.4 });

    // 5. Ambient Sparkle Particles
    const particleCount = 45;
    const particleGeo = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePositions[i] = (Math.random() - 0.5) * 10;
      particlePositions[i + 1] = (Math.random() - 0.5) * 10;
      particlePositions[i + 2] = (Math.random() - 0.5) * 5;
    }

    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x8C2B32,
      size: 0.05,
      transparent: true,
      opacity: 0.45,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Mouse tracking variables
    let targetRotX = 0;
    let targetRotY = 0;
    let targetCamX = 0;
    let targetCamY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      
      setMousePos({ x, y });

      if (!prefersReducedMotion) {
        targetRotY = x * 0.35;
        targetRotX = -y * 0.25;
        targetCamX = x * 0.4;
        targetCamY = y * 0.3;
      }
    };

    window.addEventListener('mousemove', handleMouseMove);

    // Resize Handler
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    // Animation Loop with IntersectionObserver
    let animationFrameId: number;
    let isVisible = true;
    let clock = new THREE.Clock();

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.1 }
    );
    observer.observe(container);

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      if (!isVisible) return;

      const elapsed = clock.getElapsedTime();

      // Smooth central object continuous rotation
      if (!prefersReducedMotion) {
        centralGroup.rotation.y += 0.004;
        centralGroup.rotation.x = Math.sin(elapsed * 0.5) * 0.05;

        // Smooth mouse damping
        centralGroup.rotation.y += (targetRotY - centralGroup.rotation.y * 0.1) * 0.05;
        centralGroup.rotation.x += (targetRotX - centralGroup.rotation.x * 0.1) * 0.05;

        camera.position.x += (targetCamX - camera.position.x) * 0.05;
        camera.position.y += (targetCamY - camera.position.y) * 0.05;
        camera.lookAt(0, 0, 0);

        // Float satellites
        floatMeshes.forEach((item, idx) => {
          item.mesh.position.y = item.initialY + Math.sin(elapsed * item.speed + idx) * 0.18;
          item.mesh.rotation.x += 0.008 * item.speed;
          item.mesh.rotation.y += 0.01 * item.speed;
        });

        // Subtle particle drift
        particles.rotation.y = elapsed * 0.02;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      observer.disconnect();
      cancelAnimationFrame(animationFrameId);

      // Dispose Three.js resources
      renderer.dispose();
      sphereGeo.dispose();
      sphereMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      headGeo.dispose();
      headMat.dispose();
      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative w-full aspect-square max-w-[320px] sm:max-w-[420px] lg:max-w-[480px] mx-auto select-none">
      {/* Background radial glow */}
      <div className="absolute inset-0 bg-gradient-to-tr from-[#8C2B32]/10 via-[#FDF2F4]/60 to-transparent rounded-full blur-3xl -z-10 pointer-events-none" />

      {/* 3D WebGL Canvas Mount */}
      <div 
        ref={mountRef} 
        className="w-full h-full cursor-grab active:cursor-grabbing"
        aria-label="Interactive 3D Creetadevs planet and technology ecosystem"
      />

      {/* Floating Frosted Technology Badge Cards */}
      {techBadges.map((badge) => {
        // Dynamic subtle mouse parallax for floating badges
        const badgeOffsetX = mousePos.x * 12;
        const badgeOffsetY = mousePos.y * 12;

        return (
          <div
            key={badge.id}
            style={{
              transform: `translate3d(${badgeOffsetX}px, ${badgeOffsetY}px, 0)`,
              transition: 'transform 0.4s cubic-bezier(0.2, 0.8, 0.2, 1)',
            }}
            className={`absolute ${badge.positionClass} z-10 pointer-events-auto`}
          >
            <div className="group flex flex-col items-center justify-center p-1.5 sm:p-2.5 lg:p-3 rounded-xl sm:rounded-2xl bg-white/85 backdrop-blur-md border border-navy/5 shadow-[0_4px_16px_rgba(15,23,42,0.06)] hover:shadow-[0_12px_32px_rgba(140,43,50,0.12)] hover:border-[#8C2B32]/30 hover:-translate-y-1 transition-all duration-300">
              <div className="w-7 h-7 sm:w-9 sm:h-9 rounded-lg sm:rounded-xl bg-[#FDF2F4] flex items-center justify-center group-hover:scale-110 group-hover:bg-[#8C2B32]/10 transition-transform duration-300 [&>svg]:w-3.5 [&>svg]:h-3.5 sm:[&>svg]:w-4.5 sm:[&>svg]:h-4.5">
                {badge.icon}
              </div>
              <span className="mt-1 sm:mt-1.5 text-[9px] sm:text-[11px] font-bold text-[#0F172A] tracking-tight whitespace-nowrap">
                {badge.name}
              </span>
            </div>
          </div>
        );
      })}

      {/* Handwritten cursive annotation: "Turning Ideas into Impact" with curved arrow */}
      <div className="absolute bottom-[2%] right-[-2%] sm:right-[2%] pointer-events-none hidden sm:flex flex-col items-end">
        <div className="font-serif italic text-sm text-[#8C2B32]/85 tracking-wide rotate-[-6deg] font-medium select-none">
          Turning<br />Ideas into<br />Impact
        </div>
        <svg 
          className="w-10 h-10 text-[#8C2B32]/70 -mt-1 -mr-2 rotate-[-15deg]" 
          viewBox="0 0 50 50" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeLinecap="round"
        >
          <path d="M 10 15 Q 35 25 25 45" />
          <path d="M 20 40 L 25 45 L 32 38" />
        </svg>
      </div>
    </div>
  );
};
