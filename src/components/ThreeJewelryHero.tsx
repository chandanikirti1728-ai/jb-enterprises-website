import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Sparkles, RotateCw } from 'lucide-react';

export const ThreeJewelryHero: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isInteracting, setIsInteracting] = useState(false);

  useEffect(() => {
    if (!containerRef.current) return;
    const container = containerRef.current;

    // Scene setup
    const scene = new THREE.Scene();
    
    // Camera
    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      100
    );
    camera.position.set(0, 0, 7.5);

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;

    // Clear previous children
    while (container.firstChild) {
      container.removeChild(container.firstChild);
    }
    container.appendChild(renderer.domElement);

    // Group for the entire 3D jewelry assembly
    const jewelryGroup = new THREE.Group();
    scene.add(jewelryGroup);

    // 1. Gold Ring Band
    const bandGeometry = new THREE.TorusGeometry(1.6, 0.18, 32, 100);
    const goldMaterial = new THREE.MeshStandardMaterial({
      color: 0xD4AF37,
      roughness: 0.18,
      metalness: 0.95,
      emissive: 0x221a05,
      emissiveIntensity: 0.2,
    });
    const bandMesh = new THREE.Mesh(bandGeometry, goldMaterial);
    bandMesh.rotation.x = Math.PI / 2.2;
    jewelryGroup.add(bandMesh);

    // 2. Secondary Inner Bezel Ring
    const innerBandGeom = new THREE.TorusGeometry(1.6, 0.06, 24, 80);
    const innerBandMaterial = new THREE.MeshStandardMaterial({
      color: 0xF7E7B4,
      roughness: 0.1,
      metalness: 0.98,
    });
    const innerBand = new THREE.Mesh(innerBandGeom, innerBandMaterial);
    innerBand.rotation.x = Math.PI / 2.2;
    innerBand.scale.set(0.98, 0.98, 1.3);
    jewelryGroup.add(innerBand);

    // 3. Center Diamond / Gemstone (Faceted Octahedron)
    const gemGeometry = new THREE.OctahedronGeometry(0.85, 2);
    const gemMaterial = new THREE.MeshPhysicalMaterial({
      color: 0xFFFFFF,
      roughness: 0.05,
      metalness: 0.1,
      transmission: 0.9,
      thickness: 1.2,
      ior: 2.4, // Diamond IOR
      reflectivity: 0.95,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
    });
    const gemMesh = new THREE.Mesh(gemGeometry, gemMaterial);
    gemMesh.position.set(0, 1.6, 0);
    gemMesh.rotation.y = Math.PI / 4;
    jewelryGroup.add(gemMesh);

    // 4. Gold Prongs / Crown Setting
    const prongGeometry = new THREE.CylinderGeometry(0.04, 0.06, 0.6, 16);
    const prongPositions = [
      [0.45, 1.45, 0.45],
      [-0.45, 1.45, 0.45],
      [0.45, 1.45, -0.45],
      [-0.45, 1.45, -0.45],
    ];

    prongPositions.forEach(([x, y, z]) => {
      const prong = new THREE.Mesh(prongGeometry, goldMaterial);
      prong.position.set(x, y, z);
      prong.rotation.x = z > 0 ? 0.15 : -0.15;
      prong.rotation.z = x > 0 ? -0.15 : 0.15;
      jewelryGroup.add(prong);
    });

    // 5. Floating Micro Gem Accent Beads
    const miniGemGeom = new THREE.IcosahedronGeometry(0.12, 0);
    const miniGemMat = new THREE.MeshStandardMaterial({
      color: 0xFDF8E2,
      metalness: 0.8,
      roughness: 0.2,
    });

    const floatingBeads: THREE.Mesh[] = [];
    for (let i = 0; i < 8; i++) {
      const bead = new THREE.Mesh(miniGemGeom, miniGemMat);
      const angle = (i / 8) * Math.PI * 2;
      const radius = 2.4 + Math.sin(i * 1.5) * 0.3;
      bead.position.set(
        Math.cos(angle) * radius,
        Math.sin(angle * 2) * 0.5,
        Math.sin(angle) * radius
      );
      scene.add(bead);
      floatingBeads.push(bead);
    }

    // 6. Floating Golden Stardust Particles
    const particleCount = 160;
    const particlePositions = new Float32Array(particleCount * 3);
    const particleScales = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      particlePositions[i3] = (Math.random() - 0.5) * 9;
      particlePositions[i3 + 1] = (Math.random() - 0.5) * 7;
      particlePositions[i3 + 2] = (Math.random() - 0.5) * 7;
      particleScales[i] = Math.random() * 0.05 + 0.02;
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));

    // Particle texture / material
    const particleMaterial = new THREE.PointsMaterial({
      color: 0xD4AF37,
      size: 0.08,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    scene.add(particles);

    // 7. Lighting
    const ambientLight = new THREE.AmbientLight(0xFFF9EE, 1.2);
    scene.add(ambientLight);

    const mainKeyLight = new THREE.DirectionalLight(0xFFFFFF, 2.8);
    mainKeyLight.position.set(5, 6, 4);
    scene.add(mainKeyLight);

    const goldFillLight = new THREE.PointLight(0xD4AF37, 3.5, 12);
    goldFillLight.position.set(-4, -2, 3);
    scene.add(goldFillLight);

    const specularLight = new THREE.PointLight(0xFFFFFF, 4.0, 10);
    specularLight.position.set(2, 4, 3);
    scene.add(specularLight);

    // Mouse Interaction
    let mouseX = 0;
    let mouseY = 0;
    let targetRotationX = 0.2;
    let targetRotationY = 0;
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };

    const onPointerMove = (e: MouseEvent | TouchEvent) => {
      const clientX = 'touches' in e ? e.touches[0].clientX : (e as MouseEvent).clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : (e as MouseEvent).clientY;
      
      const rect = container.getBoundingClientRect();
      const x = ((clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((clientY - rect.top) / rect.height) * 2 - 1);
      
      mouseX = x;
      mouseY = y;

      if (isDragging) {
        const deltaX = clientX - previousMousePosition.x;
        const deltaY = clientY - previousMousePosition.y;
        targetRotationY += deltaX * 0.01;
        targetRotationX += deltaY * 0.01;
        previousMousePosition = { x: clientX, y: clientY };
      }

      // Move specular point light slightly with mouse for dynamic glitter
      specularLight.position.x = x * 4;
      specularLight.position.y = y * 4 + 2;
    };

    const onPointerDown = (e: MouseEvent | TouchEvent) => {
      isDragging = true;
      setIsInteracting(true);
      const clientX = 'touches' in e ? e.touches[0].clientX : (e as MouseEvent).clientX;
      const clientY = 'touches' in e ? e.touches[0].clientY : (e as MouseEvent).clientY;
      previousMousePosition = { x: clientX, y: clientY };
    };

    const onPointerUp = () => {
      isDragging = false;
      setIsInteracting(false);
    };

    window.addEventListener('mousemove', onPointerMove, { passive: true });
    container.addEventListener('mousedown', onPointerDown);
    window.addEventListener('mouseup', onPointerUp);
    container.addEventListener('touchstart', onPointerDown, { passive: true });
    window.addEventListener('touchmove', onPointerMove, { passive: true });
    window.addEventListener('touchend', onPointerUp);

    // Responsive Resize
    const handleResize = () => {
      if (!container) return;
      const width = container.clientWidth;
      const height = container.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      // Smooth auto-rotation with mouse influence
      if (!isDragging) {
        targetRotationY += 0.008;
      }

      // Interpolate jewelry rotation
      jewelryGroup.rotation.y += (targetRotationY + mouseX * 0.4 - jewelryGroup.rotation.y) * 0.06;
      jewelryGroup.rotation.x += (targetRotationX - mouseY * 0.3 - jewelryGroup.rotation.x) * 0.06;
      jewelryGroup.position.y = Math.sin(elapsedTime * 1.5) * 0.15;

      // Rotate gemstone independently for dynamic sparkle
      gemMesh.rotation.y += 0.015;
      gemMesh.rotation.z = Math.sin(elapsedTime * 2) * 0.1;

      // Animate floating beads
      floatingBeads.forEach((bead, index) => {
        const speed = 0.6 + index * 0.1;
        const currentAngle = elapsedTime * speed + (index * Math.PI) / 4;
        const currentRadius = 2.2 + Math.sin(elapsedTime + index) * 0.3;
        bead.position.x = Math.cos(currentAngle) * currentRadius;
        bead.position.z = Math.sin(currentAngle) * currentRadius;
        bead.position.y = Math.sin(elapsedTime * 2 + index) * 0.4;
        bead.rotation.x += 0.02;
        bead.rotation.y += 0.03;
      });

      // Animate particles
      particles.rotation.y = elapsedTime * 0.04;
      particles.rotation.x = Math.sin(elapsedTime * 0.03) * 0.1;

      renderer.render(scene, camera);
    };

    animate();

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      window.removeEventListener('mousemove', onPointerMove);
      container.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('mouseup', onPointerUp);
      container.removeEventListener('touchstart', onPointerDown);
      window.removeEventListener('touchmove', onPointerMove);
      window.removeEventListener('touchend', onPointerUp);
      
      renderer.dispose();
      bandGeometry.dispose();
      innerBandGeom.dispose();
      gemGeometry.dispose();
      prongGeometry.dispose();
      miniGemGeom.dispose();
      particleGeometry.dispose();
      goldMaterial.dispose();
      innerBandMaterial.dispose();
      gemMaterial.dispose();
      particleMaterial.dispose();
    };
  }, []);

  return (
    <div className="relative w-full h-[400px] sm:h-[480px] lg:h-[560px] flex items-center justify-center select-none overflow-hidden">
      {/* Subtle Ambient Radial Glow */}
      <div className="absolute inset-0 bg-radial from-[#C5A059]/20 via-transparent to-transparent pointer-events-none rounded-full blur-3xl transform scale-75 opacity-70" />
      
      {/* 3D Canvas Mount Point */}
      <div 
        ref={containerRef} 
        className="w-full h-full cursor-grab active:cursor-grabbing touch-none z-10"
        title="Interactive 3D Jewel - Drag to rotate"
      />

      {/* Floating 3D Badge Indicator */}
      <div className="absolute bottom-4 right-4 sm:bottom-6 sm:right-6 z-20 flex items-center gap-2 bg-[#FAF7F2]/90 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-[#D4AF37]/30 shadow-sm text-xs text-[#6B572B] font-medium transition-all">
        <Sparkles className="w-3.5 h-3.5 text-[#C5A059] animate-spin" style={{ animationDuration: '6s' }} />
        <span>3D Interactive Ring</span>
        <RotateCw className={`w-3 h-3 text-[#C5A059] ${isInteracting ? 'animate-spin' : ''}`} />
      </div>

      {/* Micro Luxury Tag */}
      <div className="absolute top-4 left-4 sm:top-6 sm:left-6 z-20 flex items-center gap-2 bg-[#1A1A1A]/80 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-[#D4AF37]/40 shadow-sm text-xs text-[#FAF7F2] font-medium">
        <span className="w-2 h-2 rounded-full bg-[#C5A059] animate-ping" />
        <span>24K Micron Gold Plated Finish</span>
      </div>
    </div>
  );
};
