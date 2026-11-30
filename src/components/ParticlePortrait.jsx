import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';

export default function ParticlePortrait({
  isTriggered = true,
  replayKey = 0,
  targetRef,
  onSnap,
}) {
  const mountRef = useRef(null);
  const onSnapRef = useRef(onSnap);
  onSnapRef.current = onSnap;
  const isTriggeredRef = useRef(isTriggered);
  isTriggeredRef.current = isTriggered;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let isDisposed = false;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || window.innerHeight;

    // Three.js Scene Setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 3000);
    camera.position.z = 280;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    let animationFrameId;
    let material;
    let geometry;
    let points;
    let hasCalledSnap = false;
    let startTime = null;
    let resizeObserver = null;

    // Stores normalized UV offsets (u, v) for each particle for dynamic re-projection
    const normalizedUVs = [];

    // Function to dynamically synchronize target coordinates with DOM <img> rect
    const recalculateTargetPositions = () => {
      if (!geometry || isDisposed) return;

      const vFov = (camera.fov * Math.PI) / 180;
      const visibleHeight = 2 * Math.tan(vFov / 2) * camera.position.z;
      const unitsPerPixel = visibleHeight / height;

      const targetEl = targetRef?.current;
      const rect = targetEl ? targetEl.getBoundingClientRect() : null;

      let targetW3D, targetH3D, centerX3D, centerY3D;

      if (rect && rect.width > 0 && rect.height > 0) {
        targetW3D = rect.width * unitsPerPixel;
        targetH3D = rect.height * unitsPerPixel;
        const screenCX = rect.left + rect.width / 2;
        const screenCY = rect.top + rect.height / 2;
        centerX3D = (screenCX - width / 2) * unitsPerPixel;
        centerY3D = -(screenCY - height / 2) * unitsPerPixel;
      } else {
        const isMobile = width < 768;
        targetH3D = isMobile ? visibleHeight * 0.52 : visibleHeight * 0.60;
        targetW3D = targetH3D * (714 / 1024);
        centerX3D = 0;
        centerY3D = visibleHeight * 0.03;
      }

      const posAttr = geometry.getAttribute('position');
      if (posAttr && normalizedUVs.length > 0) {
        const arr = posAttr.array;
        for (let i = 0; i < normalizedUVs.length; i++) {
          const uv = normalizedUVs[i];
          arr[i * 3] = centerX3D + uv.u * targetW3D;
          arr[i * 3 + 1] = centerY3D - uv.v * targetH3D;
          arr[i * 3 + 2] = 0.0;
        }
        posAttr.needsUpdate = true;
      }
    };

    // Mouse Tracking in 3D Space
    const mouse = new THREE.Vector2(0, 0);
    const targetMouse = new THREE.Vector2(0, 0);

    const handleMouseMove = (e) => {
      const rect = container.getBoundingClientRect();
      targetMouse.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      targetMouse.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
    };

    const handleMouseLeave = () => {
      targetMouse.set(0, 0);
    };

    window.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseleave', handleMouseLeave);

    // Load High-Resolution Photographic Source
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = '/images/hero_portrait.png';

    img.onload = () => {
      if (isDisposed) return;

      const sampleW = 230;
      const sampleH = 330;
      const canvas = document.createElement('canvas');
      canvas.width = sampleW;
      canvas.height = sampleH;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0, sampleW, sampleH);

      const imgData = ctx.getImageData(0, 0, sampleW, sampleH).data;

      const vFov = (camera.fov * Math.PI) / 180;
      const visibleHeight = 2 * Math.tan(vFov / 2) * camera.position.z;
      const unitsPerPixel = visibleHeight / height;

      const screenHalfW = (width / 2) * unitsPerPixel;
      const screenHalfH = (height / 2) * unitsPerPixel;

      const targetPositions = [];
      const initialPositions = [];
      const colors = [];
      const alphas = [];
      const delays = [];
      const swirlDirs = [];

      normalizedUVs.length = 0;

      // 1. High-Density Sampling: extract photographic grayscale & alpha
      for (let y = 0; y < sampleH; y++) {
        for (let x = 0; x < sampleW; x++) {
          const idx = (y * sampleW + x) * 4;
          const r = imgData[idx] / 255.0;
          const g = imgData[idx + 1] / 255.0;
          const b = imgData[idx + 2] / 255.0;
          const a = imgData[idx + 3] / 255.0;

          // Skip fully transparent background
          if (a > 0.04 && (r > 0.015 || g > 0.015 || b > 0.015)) {
            // Save normalized UV coordinates
            const u = x / sampleW - 0.5;
            const v = y / sampleH - 0.5;
            normalizedUVs.push({ u, v });

            // Initial placeholder coordinates (will be recalculated dynamically)
            targetPositions.push(0, 0, 0);

            // Exact photographic grayscale RGB
            colors.push(r, g, b);
            alphas.push(a);

            // Spawn from all 4 borders off-screen (top, bottom, left, right)
            const edge = Math.floor(Math.random() * 4);
            let ix, iy;
            if (edge === 0) { // Top off-screen
              ix = (Math.random() - 0.5) * screenHalfW * 2.8;
              iy = screenHalfH + 40 + Math.random() * 450;
            } else if (edge === 1) { // Bottom off-screen
              ix = (Math.random() - 0.5) * screenHalfW * 2.8;
              iy = -screenHalfH - 40 - Math.random() * 450;
            } else if (edge === 2) { // Left off-screen
              ix = -screenHalfW - 40 - Math.random() * 450;
              iy = (Math.random() - 0.5) * screenHalfH * 2.8;
            } else { // Right off-screen
              ix = screenHalfW + 40 + Math.random() * 450;
              iy = (Math.random() - 0.5) * screenHalfH * 2.8;
            }
            // Z depth safely bounded in front of camera (camera is at z=280)
            const iz = (Math.random() - 0.5) * 140;

            initialPositions.push(ix, iy, iz);

            delays.push(Math.random() * 0.26);
            swirlDirs.push(Math.random() > 0.5 ? 1.0 : -1.0);
          }
        }
      }

      geometry = new THREE.BufferGeometry();
      geometry.setAttribute('position', new THREE.Float32BufferAttribute(targetPositions, 3));
      geometry.setAttribute('aInitialPos', new THREE.Float32BufferAttribute(initialPositions, 3));
      geometry.setAttribute('aColor', new THREE.Float32BufferAttribute(colors, 3));
      geometry.setAttribute('aAlpha', new THREE.Float32BufferAttribute(alphas, 1));
      geometry.setAttribute('aDelay', new THREE.Float32BufferAttribute(delays, 1));
      geometry.setAttribute('aSwirlDir', new THREE.Float32BufferAttribute(swirlDirs, 1));

      // Compute exact 3D target coordinates dynamically
      recalculateTargetPositions();

      // Attach ResizeObserver to DOM target element to track any layout shifts
      if (window.ResizeObserver && targetRef?.current) {
        resizeObserver = new ResizeObserver(() => {
          recalculateTargetPositions();
        });
        resizeObserver.observe(targetRef.current);
      }

      // Custom GPU Shader: Luminescent White Swarm In-Flight -> Seamless Photographic Grayscale on Arrival
      material = new THREE.ShaderMaterial({
        transparent: true,
        depthWrite: false,
        blending: THREE.NormalBlending,
        uniforms: {
          uTime: { value: 0 },
          uProgress: { value: prefersReducedMotion ? 1.0 : 0.0 },
          uPixelRatio: { value: Math.min(window.devicePixelRatio, 2) },
        },
        vertexShader: `
          uniform float uTime;
          uniform float uProgress;
          uniform float uPixelRatio;

          attribute vec3 aInitialPos;
          attribute vec3 aColor;
          attribute float aAlpha;
          attribute float aDelay;
          attribute float aSwirlDir;

          varying vec3 vColor;
          varying float vAlpha;

          void main() {
            // Eased cubic-out velocity
            float p = clamp((uProgress - aDelay) / (1.0 - aDelay), 0.0, 1.0);
            float easeP = 1.0 - pow(1.0 - p, 3.0);

            // Interpolate from off-screen outer coordinates to target photo coordinates
            vec3 pos = mix(aInitialPos, position, easeP);

            // Inward spiral vortex during flight
            if (easeP < 0.99) {
              float swirl = (1.0 - easeP) * 1.8 * aSwirlDir;
              float cosS = cos(swirl);
              float sinS = sin(swirl);
              float nx = pos.x * cosS - pos.y * sinS;
              float ny = pos.x * sinS + pos.y * cosS;
              pos.x = nx;
              pos.y = ny;
            }

            vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
            gl_Position = projectionMatrix * mvPosition;

            // In-flight: Brilliant starry white swarm (visible from all directions)
            vec3 flightColor = vec3(0.92, 0.96, 1.0);
            // On arrival: Exact photographic tone with subtle rim luminance for silhouette
            vec3 targetColor = aColor;
            targetColor = max(targetColor, vec3(0.14 * aAlpha));

            // Smoothly morph from brilliant starry swarm to photographic portrait
            vColor = mix(flightColor, targetColor, smoothstep(0.35, 0.92, easeP));

            // Particle Size: 1.6px starry points in flight, tiny 1.1px - 1.4px in final portrait
            float lum = (aColor.r + aColor.g + aColor.b) * 0.333;
            float baseSize = mix(1.6, 1.1 + lum * 0.45, smoothstep(0.4, 0.92, easeP));
            float distFactor = 280.0 / max(10.0, -mvPosition.z);
            gl_PointSize = clamp(baseSize * uPixelRatio * distFactor, 1.0, 3.2);

            // Fade in alpha smoothly as particles enter screen
            float fade = smoothstep(0.0, 0.08, uProgress);
            vAlpha = fade * aAlpha;
          }
        `,
        fragmentShader: `
          varying vec3 vColor;
          varying float vAlpha;

          void main() {
            // Soft circular particle
            vec2 coord = gl_PointCoord - vec2(0.5);
            float dist = length(coord);
            if (dist > 0.5) discard;

            float soft = smoothstep(0.5, 0.08, dist);
            gl_FragColor = vec4(vColor, vAlpha * soft);
          }
        `,
      });

      points = new THREE.Points(geometry, material);
      scene.add(points);

      // Animation Timeline: ~2.2 seconds snap duration
      const duration = 2200;

      const animate = (currentTime) => {
        if (isDisposed) return;
        animationFrameId = requestAnimationFrame(animate);

        let progress = 0.0;
        if (isTriggeredRef.current) {
          if (startTime === null) startTime = currentTime;
          const elapsed = currentTime - startTime;
          progress = Math.min(1.0, elapsed / duration);
        }

        if (prefersReducedMotion) progress = 1.0;

        material.uniforms.uTime.value = currentTime * 0.001;
        material.uniforms.uProgress.value = progress;

        // Subtle camera parallax
        mouse.lerp(targetMouse, 0.05);
        camera.position.x = mouse.x * 5.0;
        camera.position.y = mouse.y * 3.0;
        camera.lookAt(0, 0, 0);

        renderer.render(scene, camera);

        // Snap & trigger crossfade when ~90% of particles have arrived
        if (progress >= 0.88 && !hasCalledSnap) {
          hasCalledSnap = true;
          if (onSnapRef.current) {
            onSnapRef.current();
          }
        }
      };

      animationFrameId = requestAnimationFrame(animate);
    };

    // Responsive Resize Handler
    const handleResize = () => {
      if (!container || isDisposed) return;
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || window.innerHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
      if (material) {
        material.uniforms.uPixelRatio.value = Math.min(window.devicePixelRatio, 2);
      }
      recalculateTargetPositions();
    };

    window.addEventListener('resize', handleResize);

    return () => {
      isDisposed = true;
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseleave', handleMouseLeave);
      if (resizeObserver) resizeObserver.disconnect();
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      if (geometry) geometry.dispose();
      if (material) material.dispose();
      renderer.dispose();
    };
  }, [replayKey]);

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 w-full h-full overflow-hidden select-none pointer-events-none z-10"
    />
  );
}
