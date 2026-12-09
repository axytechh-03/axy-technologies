"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

interface HeroScene3DProps {
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
}

type ViewportTier = "desktop" | "tablet" | "mobile";

/**
 * HeroScene3D
 *
 * Layered translucent 3D Digital Core rendered in Three.js with sapphire/electric-blue
 * faceted core geometry, interconnected polyhedral edge lattices, dual inner gimbals,
 * vertex anchor nodes, outer ecosystem orbital rings, and restrained ambient points.
 * Adapts detail and camera framing across desktop, tablet, and mobile viewports.
 */
export const HeroScene3D: React.FC<HeroScene3DProps> = ({ pointerRef }) => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [tier, setTier] = useState<ViewportTier | "off">("off");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updateTier = () => {
      if (mqMotion.matches) {
        setTier("off");
        return;
      }
      const w = window.innerWidth;
      if (w >= 1024) setTier("desktop");
      else if (w >= 640) setTier("tablet");
      else setTier("mobile");
    };

    const frame = requestAnimationFrame(updateTier);
    window.addEventListener("resize", updateTier, { passive: true });
    mqMotion.addEventListener("change", updateTier);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", updateTier);
      mqMotion.removeEventListener("change", updateTier);
    };
  }, []);

  useEffect(() => {
    if (tier === "off") return;
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let animId = 0;
    let isVisible = true;
    const disposables: Array<{ dispose: () => void }> = [];

    const track = <T extends { dispose: () => void }>(item: T): T => {
      disposables.push(item);
      return item;
    };

    const config =
      tier === "desktop"
        ? {
            camZ: 7.4,
            coreR: 0.72,
            latticeR: 1.12,
            cageR: 1.54,
            gimbalR: 1.32,
            outerR: 2.32,
            ring1R: 2.74,
            ring2R: 3.12,
            ringTube: 0.015,
            particles: 36,
            maxDpr: 1.75,
            speed: 0.9,
          }
        : tier === "tablet"
        ? {
            camZ: 7.9,
            coreR: 0.68,
            latticeR: 1.06,
            cageR: 1.46,
            gimbalR: 1.25,
            outerR: 2.22,
            ring1R: 2.62,
            ring2R: 2.98,
            ringTube: 0.017,
            particles: 24,
            maxDpr: 1.5,
            speed: 0.85,
          }
        : {
            camZ: 8.3,
            coreR: 0.66,
            latticeR: 1.02,
            cageR: 1.4,
            gimbalR: 1.2,
            outerR: 2.14,
            ring1R: 2.54,
            ring2R: 2.88,
            ringTube: 0.021,
            particles: 18,
            maxDpr: 1.35,
            speed: 0.8,
          };

    try {
      const width = container.clientWidth || 340;
      const height = container.clientHeight || 340;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
      camera.position.set(0, 0, config.camZ);

      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: tier === "mobile" ? "low-power" : "high-performance",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, config.maxDpr));
      renderer.setSize(width, height);
      renderer.setClearColor(0x000000, 0);

      container.appendChild(renderer.domElement);

      // Lighting rig for deep sapphire specular reflections & subtle violet rim
      const ambientLight = new THREE.AmbientLight(0x415ca8, 1.15);
      const keyLight = new THREE.DirectionalLight(0xc2d6ff, 2.2);
      keyLight.position.set(4.5, 5.5, 6);
      const bluePoint = new THREE.PointLight(0x4169f5, 3.4, 14);
      bluePoint.position.set(-2.8, -1.8, 4.2);
      const violetRim = new THREE.PointLight(0x9163f5, 2.6, 14);
      violetRim.position.set(3.4, -2.6, -2.5);
      scene.add(ambientLight, keyLight, bluePoint, violetRim);

      const rootGroup = new THREE.Group();
      scene.add(rootGroup);

      // 1. Inner Translucent Sapphire Faceted Core (Dodecahedron)
      const nucleusGroup = new THREE.Group();
      rootGroup.add(nucleusGroup);

      const coreGeo = track(new THREE.DodecahedronGeometry(config.coreR, 0));
      const coreMat = track(
        new THREE.MeshPhongMaterial({
          color: 0x0d225c,
          emissive: 0x081338,
          specular: 0x9ab8ff,
          shininess: 95,
          flatShading: true,
          transparent: true,
          opacity: 0.68,
        })
      );
      const coreMesh = new THREE.Mesh(coreGeo, coreMat);
      nucleusGroup.add(coreMesh);

      const coreEdgesGeo = track(new THREE.EdgesGeometry(coreGeo));
      const coreEdgesMat = track(
        new THREE.LineBasicMaterial({
          color: 0x89adff,
          transparent: true,
          opacity: 0.44,
        })
      );
      nucleusGroup.add(new THREE.LineSegments(coreEdgesGeo, coreEdgesMat));

      // 2. Interconnected Translucent Lattice Layer (Octahedron + Structural Edges)
      const latticeGroup = new THREE.Group();
      rootGroup.add(latticeGroup);

      const latticeGeo = track(new THREE.OctahedronGeometry(config.latticeR, 0));
      const latticeMat = track(
        new THREE.MeshPhongMaterial({
          color: 0x1e43b5,
          emissive: 0x111a4d,
          specular: 0xc2abff,
          shininess: 115,
          flatShading: true,
          transparent: true,
          opacity: 0.16,
          depthWrite: false,
          side: THREE.DoubleSide,
        })
      );
      const latticeMesh = new THREE.Mesh(latticeGeo, latticeMat);
      latticeGroup.add(latticeMesh);

      const latticeEdgesGeo = track(new THREE.EdgesGeometry(latticeGeo));
      const latticeEdgesMat = track(
        new THREE.LineBasicMaterial({
          color: 0x6c96ff,
          transparent: true,
          opacity: 0.46,
        })
      );
      latticeGroup.add(new THREE.LineSegments(latticeEdgesGeo, latticeEdgesMat));

      // 3. Structural Architectural Cage + Vertex Nodes (Icosahedron)
      const cageGroup = new THREE.Group();
      rootGroup.add(cageGroup);

      const cageGeo = track(new THREE.IcosahedronGeometry(config.cageR, 0));
      const cageEdgesGeo = track(new THREE.EdgesGeometry(cageGeo));
      const cageEdgesMat = track(
        new THREE.LineBasicMaterial({
          color: 0x567cf7,
          transparent: true,
          opacity: 0.42,
        })
      );
      cageGroup.add(new THREE.LineSegments(cageEdgesGeo, cageEdgesMat));

      // Subtle anchor vertices on the Icosahedron cage intersections
      const vertexNodesMat = track(
        new THREE.PointsMaterial({
          color: 0xc8daff,
          size: tier === "mobile" ? 0.082 : 0.074,
          transparent: true,
          opacity: 0.88,
        })
      );
      cageGroup.add(new THREE.Points(cageGeo, vertexNodesMat));

      // Dual precision gyroscopic inner rings around the nucleus
      const gimbal1Geo = track(
        new THREE.TorusGeometry(config.gimbalR, config.ringTube * 0.85, 10, 72)
      );
      const gimbal1Mat = track(
        new THREE.MeshBasicMaterial({
          color: 0x7da4ff,
          transparent: true,
          opacity: 0.46,
        })
      );
      const gimbal1 = new THREE.Mesh(gimbal1Geo, gimbal1Mat);
      gimbal1.rotation.x = Math.PI * 0.28;
      gimbal1.rotation.y = Math.PI * 0.22;
      rootGroup.add(gimbal1);

      const gimbal2Geo = track(
        new THREE.TorusGeometry(config.gimbalR * 1.08, config.ringTube * 0.72, 10, 72)
      );
      const gimbal2Mat = track(
        new THREE.MeshBasicMaterial({
          color: 0x9b72f5,
          transparent: true,
          opacity: 0.38,
        })
      );
      const gimbal2 = new THREE.Mesh(gimbal2Geo, gimbal2Mat);
      gimbal2.rotation.x = -Math.PI * 0.34;
      gimbal2.rotation.z = Math.PI * 0.24;
      rootGroup.add(gimbal2);

      // 4. Subtle Outer Ecosystem Geodesic Boundary
      const outerGeo = track(new THREE.IcosahedronGeometry(config.outerR, 1));
      const outerEdgesGeo = track(new THREE.EdgesGeometry(outerGeo));
      const outerEdgesMat = track(
        new THREE.LineBasicMaterial({
          color: 0x4169f5,
          transparent: true,
          opacity: 0.16,
        })
      );
      const outerCage = new THREE.LineSegments(outerEdgesGeo, outerEdgesMat);
      rootGroup.add(outerCage);

      // Outer Orbital Rings (Electric Blue + Violet Aura)
      const ring1Geo = track(
        new THREE.TorusGeometry(config.ring1R, config.ringTube, 10, 84)
      );
      const ring1Mat = track(
        new THREE.MeshBasicMaterial({
          color: 0x6f95ff,
          transparent: true,
          opacity: 0.48,
        })
      );
      const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
      ring1.rotation.x = Math.PI * 0.37;
      ring1.rotation.y = Math.PI * 0.12;
      rootGroup.add(ring1);

      const ring2Geo = track(
        new THREE.TorusGeometry(config.ring2R, config.ringTube * 0.84, 10, 84)
      );
      const ring2Mat = track(
        new THREE.MeshBasicMaterial({
          color: 0x9163f5,
          transparent: true,
          opacity: 0.36,
        })
      );
      const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
      ring2.rotation.x = -Math.PI * 0.31;
      ring2.rotation.y = -Math.PI * 0.18;
      rootGroup.add(ring2);

      // Restrained Spatial Field (Low clutter, depth cues only)
      const count = config.particles;
      const positions = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        const theta = (i / count) * Math.PI * 2 * 3.1;
        const phi = Math.acos(1 - (2 * (i + 0.5)) / count);
        const radius = config.outerR * 0.94 + (i % 5) * 0.22;
        positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = radius * Math.cos(phi);
        positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
      }

      const particleGeo = track(new THREE.BufferGeometry());
      particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      const particleMat = track(
        new THREE.PointsMaterial({
          color: 0xb6cbff,
          size: tier === "mobile" ? 0.056 : 0.048,
          transparent: true,
          opacity: 0.55,
        })
      );
      const particles = new THREE.Points(particleGeo, particleMat);
      rootGroup.add(particles);

      const handleResize = () => {
        if (!container || !renderer) return;
        const w = container.clientWidth || 340;
        const h = container.clientHeight || 340;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };

      const resizeObs = new ResizeObserver(handleResize);
      resizeObs.observe(container);

      const io = new IntersectionObserver(
        (entries) => {
          isVisible = entries[0]?.isIntersecting ?? true;
        },
        { threshold: 0.05 }
      );
      io.observe(container);

      const clock = new THREE.Clock();

      const animate = () => {
        animId = requestAnimationFrame(animate);
        if (!isVisible) return;

        const elapsed = clock.getElapsedTime() * config.speed;

        const targetX = pointerRef.current.x * 0.3;
        const targetY = pointerRef.current.y * 0.24;

        rootGroup.rotation.y += (targetX + elapsed * 0.1 - rootGroup.rotation.y) * 0.045;
        rootGroup.rotation.x += (-targetY + Math.sin(elapsed * 0.4) * 0.08 - rootGroup.rotation.x) * 0.045;

        // Subtle geometric breathing + counter-rotations across layered polyhedra
        const pulseScale = 1 + Math.sin(elapsed * 0.9) * 0.04;
        nucleusGroup.scale.setScalar(pulseScale);
        nucleusGroup.rotation.y = elapsed * 0.26;
        nucleusGroup.rotation.x = elapsed * 0.16;

        latticeGroup.rotation.y = -elapsed * 0.2;
        latticeGroup.rotation.z = elapsed * 0.14;
        latticeGroup.scale.setScalar(1 + Math.cos(elapsed * 0.9) * 0.025);

        cageGroup.rotation.y = elapsed * 0.11;
        cageGroup.rotation.x = -elapsed * 0.07;

        gimbal1.rotation.z = elapsed * 0.24;
        gimbal1.rotation.x = Math.PI * 0.28 + Math.sin(elapsed * 0.5) * 0.12;

        gimbal2.rotation.y = -elapsed * 0.2;
        gimbal2.rotation.z = Math.PI * 0.24 + Math.cos(elapsed * 0.45) * 0.1;

        outerCage.rotation.y = -elapsed * 0.06;
        ring1.rotation.z = elapsed * 0.16;
        ring2.rotation.z = -elapsed * 0.12;
        particles.rotation.y = elapsed * 0.04;

        renderer?.render(scene, camera);
      };

      animate();

      return () => {
        cancelAnimationFrame(animId);
        resizeObs.disconnect();
        io.disconnect();
        disposables.forEach((d) => d.dispose());
        if (renderer) {
          renderer.dispose();
          if (renderer.domElement.parentNode === container) {
            container.removeChild(renderer.domElement);
          }
        }
      };
    } catch {
      if (renderer) renderer.dispose();
    }
  }, [tier, pointerRef]);

  return (
    <div ref={mountRef} className="hero-3d-canvas" aria-hidden="true">
      {tier === "off" && (
        <svg className="hero-core-static-svg" viewBox="0 0 220 220" fill="none">
          <defs>
            <linearGradient id="staticCoreGrad" x1="40" y1="30" x2="180" y2="190" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#6f95ff" stopOpacity="0.48" />
              <stop offset="55%" stopColor="#1c3c99" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#9163f5" stopOpacity="0.45" />
            </linearGradient>
          </defs>
          <polygon points="110,28 178,68 178,152 110,192 42,152 42,68" stroke="rgba(116,158,255,0.52)" strokeWidth="1.2" fill="rgba(22,45,112,0.22)" />
          <polygon points="110,50 156,110 110,170 64,110" stroke="rgba(162,188,255,0.68)" strokeWidth="1.2" fill="url(#staticCoreGrad)" />
          <line x1="42" y1="68" x2="178" y2="152" stroke="rgba(145,99,245,0.34)" strokeWidth="1" />
          <line x1="178" y1="68" x2="42" y2="152" stroke="rgba(116,158,255,0.34)" strokeWidth="1" />
          <line x1="110" y1="28" x2="110" y2="192" stroke="rgba(154,184,255,0.4)" strokeWidth="1" />
        </svg>
      )}
    </div>
  );
};
