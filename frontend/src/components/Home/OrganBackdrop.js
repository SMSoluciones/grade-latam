import { gsap } from "gsap";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

const entranceEase = gsap.parseEase("back.out(1.3)");
export const ENTRANCE_DELAY = 0.25;
const ENTRANCE_DURATION = 0.9;
const STAGGER = 0.12;

export function entranceScale(age, delay = ENTRANCE_DELAY) {
  return entranceEase(THREE.MathUtils.clamp((age - delay) / ENTRANCE_DURATION, 0, 1));
}

export function createOrganBackdrop() {
  const group = new THREE.Group();
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const ring = new THREE.TorusGeometry(1, 0.21, 16, 64);
  const ball = new THREE.SphereGeometry(1, 24, 16);
  const cube = new RoundedBoxGeometry(1, 1, 1, 3, 0.17);
  const orbit = new THREE.TorusGeometry(1, 0.0025, 6, 128);
  const soft = (opacity) => new THREE.MeshStandardMaterial({
    roughness: 0.48, transparent: true, opacity, depthWrite: false,
  });
  const primary = soft(0.35);
  const blue = soft(0.43);
  const accent = soft(0.32);
  const line = new THREE.MeshBasicMaterial({
    transparent: true, opacity: 0.17, depthWrite: false, toneMapped: false,
  });

  const root = document.documentElement;
  const syncPalette = () => {
    const styles = getComputedStyle(root);
    const color = (name) => styles.getPropertyValue(`--color-${name}`).trim();
    primary.color.setStyle(color("primary"));
    blue.color.setStyle(color("secondary-light"));
    accent.color.setStyle(color("secondary"));
    line.color.copy(primary.color);
  };
  syncPalette();
  const themeObserver = new MutationObserver(syncPalette);
  themeObserver.observe(root, { attributes: true, attributeFilter: ["data-theme"] });

  for (const radius of [0.61, 0.77, 0.94]) {
    const circle = new THREE.Mesh(orbit, line);
    circle.scale.setScalar(radius);
    circle.rotation.set(0.16, 0.32, 0);
    circle.renderOrder = -2;
    group.add(circle);
  }

  // Positions and sizes are fractions of the shorter half of the viewport.
  let entranceStart = null;
  let entranceComplete = false;
  const pointer = new THREE.Vector2();
  const shapes = [
    [ring, primary, -0.67, 0.55, 0.18],
    [ball, blue, 0.72, 0.54, 0.106],
    [cube, primary, 0.73, -0.57, 0.19],
    [ring, blue, -0.61, -0.64, 0.145],
    [ball, accent, -0.76, -0.08, 0.046],
    [cube, blue, 0.63, 0.02, 0.085],
  ].map(([geometry, material, x, y, size]) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, 0);
    mesh.scale.setScalar(0);
    mesh.renderOrder = -1;
    group.add(mesh);
    return { mesh, x, y, size, depth: 0.04 + size * 0.24 };
  });

  return {
    group,
    resize(camera, radius) {
      const distance = radius + 4;
      group.position.z = -distance;
      const halfHeight = distance * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      group.scale.setScalar(halfHeight * Math.min(1, camera.aspect));
    },
    update(elapsed, delta, mouseX, mouseY, progress = 0) {
      // Start once, when the first organ is ready and the canvas has a size.
      if (!entranceComplete) {
        entranceStart ??= elapsed;
        const age = elapsed - entranceStart;
        shapes.forEach(({ mesh, size }, i) => {
          const delay = ENTRANCE_DELAY + i * STAGGER;
          mesh.scale.setScalar(size * (reduced.matches ? 1 : entranceScale(age, delay)));
        });
        entranceComplete = reduced.matches || age >= ENTRANCE_DELAY + (shapes.length - 1) * STAGGER + ENTRANCE_DURATION;
      }

      const time = reduced.matches ? 0 : elapsed * 0.48;
      if (reduced.matches) {
        pointer.set(0, 0);
      } else {
        const dt = Math.min(delta, 0.1);
        pointer.x = THREE.MathUtils.damp(pointer.x, mouseX, 5, dt);
        pointer.y = THREE.MathUtils.damp(pointer.y, -mouseY, 5, dt);
      }

      group.rotation.set(progress * 0.38 - pointer.y * 0.035, pointer.x * 0.045, 0);
      shapes.forEach(({ mesh, x, y, depth }, i) => {
        const phase = time + i * 1.7;
        mesh.position.x = x + pointer.x * depth;
        mesh.position.y = y + pointer.y * depth + Math.sin(phase) * 0.033;
        mesh.rotation.set(
          0.4 + Math.sin(phase) * 0.17 + pointer.y * 0.1,
          0.45 + Math.cos(phase) * 0.25 + pointer.x * 0.14,
          -0.4
        );
      });
    },
    dispose() {
      themeObserver.disconnect();
      for (const resource of [ring, ball, cube, orbit, primary, blue, accent, line]) {
        resource.dispose();
      }
    },
  };
}
