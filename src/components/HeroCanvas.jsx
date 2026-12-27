import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function HeroCanvas() {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
    const isCoarse = window.matchMedia?.("(hover: none), (pointer: coarse)")?.matches;
    const isSmallMobile = window.innerWidth < 480;
    const isMobile = window.innerWidth < 768;
    let renderer;
    let animId = 0;

    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: !isMobile, powerPreference: "high-performance" });
    } catch {
      return undefined;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.75));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(52, width / height, 0.1, 100);
    camera.position.z = 8.5;

    // Interactive Particle Field
    const particleCount = isSmallMobile ? 90 : isMobile ? 150 : 320;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const cBlue = new THREE.Color("#00d4ff");
    const cViolet = new THREE.Color("#8b5cf6");
    const cPink = new THREE.Color("#e879f9");

    for (let i = 0; i < particleCount; i++) {
      const i3 = i * 3;
      positions[i3] = (Math.random() - 0.5) * 18;
      positions[i3 + 1] = (Math.random() - 0.5) * 11;
      positions[i3 + 2] = (Math.random() - 0.5) * 8;

      const pick = i % 3 === 0 ? cBlue : i % 3 === 1 ? cViolet : cPink;
      colors[i3] = pick.r;
      colors[i3 + 1] = pick.g;
      colors[i3 + 2] = pick.b;
    }

    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    particleGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const particleMat = new THREE.PointsMaterial({
      size: 0.055,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });

    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Floating 3D Geometric Wireframe Core
    const icoGeo = new THREE.IcosahedronGeometry(1.75, 1);
    const icoMat = new THREE.MeshBasicMaterial({
      color: 0x8b5cf6,
      wireframe: true,
      transparent: true,
      opacity: 0.24,
    });
    const icoMesh = new THREE.Mesh(icoGeo, icoMat);
    icoMesh.position.set(isMobile ? 0 : 3.1, isMobile ? 0.8 : 0.3, -1.6);
    if (isMobile) icoMesh.scale.setScalar(0.8);
    scene.add(icoMesh);

    const torusGeo = new THREE.TorusGeometry(2.35, 0.018, 12, 72);
    const torusMat = new THREE.MeshBasicMaterial({
      color: 0x00d4ff,
      transparent: true,
      opacity: 0.28,
    });
    const torusMesh = new THREE.Mesh(torusGeo, torusMat);
    torusMesh.position.copy(icoMesh.position);
    if (isMobile) torusMesh.scale.setScalar(0.8);
    torusMesh.rotation.x = Math.PI / 3;
    scene.add(torusMesh);

    const mouse = { x: 0, y: 0 };
    const onPointerMove = (e) => {
      mouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    if (!isCoarse) {
      window.addEventListener("mousemove", onPointerMove, { passive: true });
    }
    window.addEventListener("resize", onResize);

    const clock = new THREE.Clock();
    const renderFrame = () => {
      const elapsed = clock.getElapsedTime();
      if (!reduced) {
        particles.rotation.y = elapsed * 0.03 + mouse.x * 0.14;
        particles.rotation.x = mouse.y * 0.08;

        icoMesh.rotation.x = elapsed * 0.18;
        icoMesh.rotation.y = elapsed * 0.25;
        torusMesh.rotation.z = elapsed * 0.22;
        torusMesh.rotation.y = Math.sin(elapsed * 0.4) * 0.35;

        camera.position.x += (mouse.x * 0.45 - camera.position.x) * 0.04;
        camera.position.y += (mouse.y * 0.3 - camera.position.y) * 0.04;
        camera.lookAt(0, 0, 0);
      }
      renderer.render(scene, camera);
      if (!reduced) {
        animId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      cancelAnimationFrame(animId);
      if (!isCoarse) {
        window.removeEventListener("mousemove", onPointerMove);
      }
      window.removeEventListener("resize", onResize);
      particleGeo.dispose();
      particleMat.dispose();
      icoGeo.dispose();
      icoMat.dispose();
      torusGeo.dispose();
      torusMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={containerRef} className="hero-canvas" aria-hidden="true" />;
}
