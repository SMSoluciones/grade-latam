import React, { useEffect, useRef } from "react";
import { createOrganBackdrop, entranceScale, ENTRANCE_DELAY } from "./OrganBackdrop";
import * as THREE from "three";
import { gsap } from "gsap";
import { loadOrgan } from "./loadOrgan";
import heartUrl from "../../assets/organs/heart.mesh?url";
import kidneyUrl from "../../assets/organs/kidney.mesh?url";
import brainUrl from "../../assets/organs/brain.mesh?url";
import liverUrl from "../../assets/organs/liver.mesh?url";

const ORGAN_MODELS = [
  { label: "Corazon", url: heartUrl, fitSize: 3.45, color: 0xe7485e },
  { label: "Kidney", url: kidneyUrl, fitSize: 3.25, color: 0xc66a86 },
  { label: "Brain", url: brainUrl, fitSize: 3.25, color: 0xf2a7b8 },
  { label: "Liver", url: liverUrl, fitSize: 3.25, color: 0xb96452 },
];

const CAROUSEL_INTERVAL_MS = 3200;
const ROTATION_SPEED = 0.14;

const HeartThree = ({ progress, reduced }) => {
  const containerRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const scene = new THREE.Scene();
    scene.background = null;

    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    camera.position.set(0, 0, 8.5);

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.domElement.className = "block w-full h-full";
    container.appendChild(renderer.domElement);

    scene.add(new THREE.HemisphereLight(0xfff8f5, 0xd3c2ed, 1.45));

    const keyLight = new THREE.DirectionalLight(0xffeee3, 1.95);
    keyLight.position.set(-5, 7, 6);
    keyLight.castShadow = true;
    const shadow = keyLight.shadow;
    shadow.mapSize.set(1024, 1024);
    Object.assign(shadow.camera, {
      left: -3, right: 3, top: 3, bottom: -3, near: 6, far: 15,
    });
    shadow.camera.updateProjectionMatrix();
    shadow.normalBias = 0.012;
    shadow.radius = 4;
    shadow.intensity = 0.8;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xbadfff, 1.65);
    rimLight.position.set(6, 3, -5);
    scene.add(rimLight);

    const material = new THREE.MeshStandardMaterial({
      roughness: 0.68,
      metalness: 0,
    });

    const floorShadow = document.createElement("div");
    floorShadow.className = "absolute inset-x-[21%] bottom-[5%] h-[10%] pointer-events-none";
    floorShadow.style.background = "radial-gradient(ellipse, rgba(43, 26, 63, 0.24), transparent 70%)";
    floorShadow.style.opacity = "0";
    container.prepend(floorShadow);

    const group = new THREE.Group();
    group.position.x = 0;
    group.position.y = 0;
    scene.add(group);
    const backdrop = createOrganBackdrop(reduced);
    backdrop.group.visible = false;
    scene.add(camera);
    camera.add(backdrop.group);
    let radius = camera.position.z;

    const controller = new AbortController();
    const geometries = new Array(ORGAN_MODELS.length).fill(null);
    let organMesh = null;
    let entranceStart = null;
    let entranceDelay = ENTRANCE_DELAY;
    let currentOrganIndex = 0;
    let carouselStarted = false;
    let carouselIntervalId = 0;
    let transitionTween = null;
    let disposed = false;
    let isHovering = false;
    let pointerNormX = 0;
    let pointerNormY = 0;
    let hoverMix = 0;
    const transitionOffsets = { z: 0 };

    const handlePointerEnter = () => {
      isHovering = true;
    };

    const handlePointerLeave = () => {
      isHovering = false;
      pointerNormX = 0;
      pointerNormY = 0;
    };

    const handlePointerMove = (event) => {
      const rect = container.getBoundingClientRect();
      const nx = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((event.clientY - rect.top) / rect.height) * 2 - 1;
      pointerNormX = THREE.MathUtils.clamp(nx, -1, 1);
      pointerNormY = THREE.MathUtils.clamp(ny, -1, 1);
    };

    container.addEventListener("pointerenter", handlePointerEnter);
    container.addEventListener("pointerleave", handlePointerLeave);
    container.addEventListener("pointermove", handlePointerMove);

    const applyOrgan = (index) => {
      const geometry = geometries[index];
      if (!geometry || disposed) return;

      if (!organMesh) {
        organMesh = new THREE.Mesh(geometry, material);
        organMesh.castShadow = organMesh.receiveShadow = true;
        organMesh.rotation.x = -0.18;
        organMesh.rotation.z = 0.14;
        group.add(organMesh);
      } else {
        organMesh.geometry = geometry;
        entranceDelay = 0;
        organMesh.scale.setScalar(1);
      }

      entranceStart = null;
      material.color.setHex(ORGAN_MODELS[index].color);

      currentOrganIndex = index;
      resize();
      container.setAttribute("aria-label", `${ORGAN_MODELS[index].label} 3D`);
    };

    const transitionToOrgan = (index) => {
      if (!organMesh || !geometries[index] || disposed || index === currentOrganIndex) {
        return;
      }

      if (transitionTween) {
        transitionTween.kill();
        transitionTween = null;
      }

      if (reduced) {
        applyOrgan(index);
        return;
      }

      transitionTween = gsap.timeline({
        onComplete: () => {
          transitionTween = null;
        },
      });

      transitionTween
        .to(
          organMesh.scale,
          {
            x: 0,
            y: 0,
            z: 0,
            duration: 0.26,
            ease: "power2.in",
          },
          0
        )
        .to(
          transitionOffsets,
          {
            z: 0.45,
            duration: 0.26,
            ease: "power2.in",
          },
          0
        )
        .add(() => {
          applyOrgan(index);
        })
        .to(
          transitionOffsets,
          {
            z: 0,
            duration: 0.4,
            ease: "power2.out",
          },
          ">"
        );
    };

    const getNextAvailableIndex = (fromIndex) => {
      for (let step = 1; step <= geometries.length; step += 1) {
        const candidate = (fromIndex + step) % geometries.length;
        if (geometries[candidate]) return candidate;
      }

      return fromIndex;
    };

    const startCarousel = () => {
      if (carouselStarted || disposed) return;
      carouselStarted = true;
      carouselIntervalId = window.setInterval(() => {
        const nextIndex = getNextAvailableIndex(currentOrganIndex);
        if (nextIndex !== currentOrganIndex) {
          transitionToOrgan(nextIndex);
        }
      }, CAROUSEL_INTERVAL_MS);
    };

    const loadModels = async () => {
      for (const [index, model] of ORGAN_MODELS.entries()) {
        try {
          const geometry = await loadOrgan(model, controller.signal);
          if (disposed) {
            geometry.dispose();
            return;
          }
          geometries[index] = geometry;
          if (!organMesh) {
            applyOrgan(index);
            if (visible) resume();
          }
        } catch (error) {
          if (disposed) return;
          console.warn("Could not load", model.label, error);
        }
      }
    };

    const resize = () => {
      const width = container.clientWidth;
      const height = container.clientHeight;
      if (!width || !height) return;

      renderer.setSize(width, height, false);
      camera.aspect = width / height;

      // Fit every rotation, including the scale overshoot and vertical bob.
      if (organMesh) {
        const { center, radius: boundsRadius } = organMesh.geometry.boundingSphere;
        const extent = (boundsRadius + center.length()) * 1.02 + 0.025;
        const halfFov = THREE.MathUtils.degToRad(camera.fov / 2);
        const limit = Math.atan(Math.tan(halfFov) * Math.min(1, camera.aspect) * 0.94);
        radius = extent / Math.sin(limit);
      }
      camera.updateProjectionMatrix();
      backdrop.group.visible = Boolean(organMesh);
      backdrop.resize(camera, radius);
    };

    resize();

    const observer = new ResizeObserver(resize);
    observer.observe(container);

    let elapsed = 0;
    let previous = 0;
    let rafId = 0;

    const animate = (now) => {
      const delta = (now - previous) / 1000;
      previous = now;
      elapsed += delta;
      if (organMesh) {
        const elevation = progress.current * 1.18;
        camera.position.set(0, radius * Math.sin(elevation), radius * Math.cos(elevation));
        camera.lookAt(0, 0, 0);
        hoverMix = THREE.MathUtils.lerp(hoverMix, isHovering ? 1 : 0, 0.04);

        const baseX = -Math.PI / 2;
        const baseY = 0;
        const baseZ = Math.PI / 2 + elapsed * ROTATION_SPEED + transitionOffsets.z;
        const hoverTiltX = pointerNormY * 0.035 * hoverMix;
        const hoverTiltY = pointerNormX * 0.045 * hoverMix;

        organMesh.rotation.x = baseX - hoverTiltX;
        organMesh.rotation.y = baseY + hoverTiltY;
        organMesh.rotation.z = baseZ;
        organMesh.position.y = Math.sin(elapsed * 0.7) * 0.025;
      }
      if (backdrop.group.visible) {
        entranceStart ??= elapsed;
        group.scale.setScalar(reduced ? 1 : entranceScale(elapsed - entranceStart, entranceDelay));
        const size = group.scale.x * organMesh.scale.x;
        floorShadow.style.opacity = String(Math.min(size, 1));
        floorShadow.style.transform = `scale(${size})`;
        backdrop.update(elapsed, delta, pointerNormX, pointerNormY, progress.current);
      }
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    let visible = false;
    let started = false;
    const resume = () => {
      previous = performance.now();
      startCarousel();
      animate(previous);
    };
    const visibility = new IntersectionObserver(([entry]) => {
      if (visible === entry.isIntersecting) return;
      visible = entry.isIntersecting;
      if (!visible) {
        cancelAnimationFrame(rafId);
        window.clearInterval(carouselIntervalId);
        carouselStarted = false;
      } else if (!started) {
        started = true;
        loadModels();
      } else if (organMesh) {
        resume();
      }
    });
    visibility.observe(container);

    return () => {
      controller.abort();
      visibility.disconnect();
      disposed = true;
      cancelAnimationFrame(rafId);
      window.clearInterval(carouselIntervalId);
      if (transitionTween) {
        transitionTween.kill();
      }
      observer.disconnect();
      container.removeEventListener("pointerenter", handlePointerEnter);
      container.removeEventListener("pointerleave", handlePointerLeave);
      container.removeEventListener("pointermove", handlePointerMove);
      if (organMesh) {
        group.remove(organMesh);
      }
      geometries.forEach((geometry) => {
        if (geometry) geometry.dispose();
      });
      backdrop.dispose();
      floorShadow.remove();
      keyLight.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [progress, reduced]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0"
      aria-label="Corazon 3D"
    />
  );
};

export default HeartThree;
