import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { MeshoptDecoder } from "three/addons/libs/meshopt_decoder.module.js";

export default function Daniel({ lecture = false, onReady }) {
  const canvas = useRef(null);
  const [status, setStatus] = useState("Cargando a Daniel…");
  const [paused, setPaused] = useState(false);
  const mixer = useRef(null);

  useEffect(() => {
    const element = canvas.current;
    const controller = new AbortController();
    const { signal } = controller;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas: element, alpha: true, antialias: true });
    } catch {
      setStatus("El navegador necesita WebGL 2 para mostrar a Daniel.");
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 20);
    camera.position.z = 4;
    const controls = lecture ? null : new OrbitControls(camera, element);
    if (controls) {
      controls.enablePan = false;
      controls.enableZoom = false;
      controls.minPolarAngle = controls.maxPolarAngle = Math.PI / 2;
    }
    const light = new THREE.DirectionalLight(0xfff1dc, 2);
    light.position.set(-3, 5, 4);
    scene.add(light, new THREE.HemisphereLight(0xffffff, 0xffeadb, 1.95));

    const resize = new ResizeObserver(() => {
      const { clientWidth: width, clientHeight: height } = element;
      if (!width || !height) return;
      const aspect = width / height;
      const top = Math.max(1.09, 0.72 / aspect);
      // Match the artwork's 717 × 504 coordinates, with the feet below the crop.
      Object.assign(camera, lecture
        ? { top: 422 / 300, bottom: -82 / 300, left: -233 / 300, right: 127 / 300 }
        : { top, bottom: -top, left: -top * aspect, right: top * aspect });
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    });
    resize.observe(element);

    function disposeModel(model) {
      model.traverse((node) => {
        if (!node.isMesh) return;
        node.geometry.dispose();
        node.skeleton?.dispose();
        for (const texture of Object.values(node.material)) {
          if (texture?.isTexture) {
            texture.dispose();
            texture.image?.close?.();
          }
        }
        node.material.dispose();
      });
    }

    async function load() {
      const response = await fetch("/daniel.glb", { signal });
      if (!response.ok) throw new Error(String(response.status));
      const data = await response.arrayBuffer();
      signal.throwIfAborted();
      const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
      const { scene: model, animations } = await loader.parseAsync(data, "");
      if (signal.aborted) return disposeModel(model);
      scene.add(model);
      const player = new THREE.AnimationMixer(model);
      mixer.current = player;
      player.clipAction(animations[0]).play();
      const arm = model.getObjectByName("BrazoL");
      const forearm = model.getObjectByName("AntebrazoR");
      const presenting = [];
      const animatedRotation = new THREE.Quaternion();
      const parentRotation = new THREE.Quaternion();
      const axis = new THREE.Vector3();
      if (lecture) {
        model.rotation.y = -0.26;
        player.setTime(1.6);
        // Keep the presenting hand above the students throughout the loop.
        for (const name of ["BrazoR", "AntebrazoR", "ManoR"]) {
          const bone = model.getObjectByName(name);
          if (bone) presenting.push({ bone, pose: bone.quaternion.clone(), animated: new THREE.Quaternion() });
        }
      }
      let previous = performance.now();
      renderer.setAnimationLoop((now) => {
        player.update(Math.min((now - previous) / 1000, 0.25));
        previous = now;
        for (const { bone, pose, animated } of presenting) {
          animated.copy(bone.quaternion);
          bone.quaternion.slerp(pose, 0.64);
          if (bone === forearm) {
            bone.parent.getWorldQuaternion(parentRotation);
            axis.set(0, 0, 1).applyQuaternion(parentRotation.invert());
            bone.quaternion.premultiply(parentRotation.setFromAxisAngle(axis, -0.78));
          }
        }
        if (lecture && arm) {
          animatedRotation.copy(arm.quaternion);
          arm.parent.getWorldQuaternion(parentRotation);
          axis.set(0, 0, 1).applyQuaternion(parentRotation.invert());
          arm.quaternion.premultiply(parentRotation.setFromAxisAngle(axis, -0.51));
        }
        renderer.render(scene, camera);
        for (const { bone, animated } of presenting) bone.quaternion.copy(animated);
        if (lecture && arm) arm.quaternion.copy(animatedRotation);
      });
      setStatus("");
      onReady?.(true);
    }
    load().catch((error) => {
      if (signal.aborted) return;
      console.error(error);
      setStatus("No se pudo cargar a Daniel. Recargá la página para volver a intentar.");
    });
    return () => {
      controller.abort();
      renderer.setAnimationLoop(null);
      mixer.current?.stopAllAction();
      mixer.current = null;
      resize.disconnect();
      controls?.dispose();
      disposeModel(scene);
      renderer.dispose();
    };
  }, [lecture, onReady]);

  if (lecture) {
    return (
      <canvas ref={canvas} aria-hidden="true"
        className="absolute inset-y-0 right-0 h-full w-[50.2092%]"
        style={{ visibility: status ? "hidden" : "visible" }} />
    );
  }

  return (
    <section aria-label="Daniel en 3D" className="flex h-svh min-h-[420px] flex-col items-center pt-24 pb-5">
      <div className="relative w-full min-h-0 flex-1">
        <canvas ref={canvas} className="block h-full w-full cursor-grab active:cursor-grabbing" aria-label="Daniel animado. Arrastrá para girarlo." />
        {status && <p role="status" className="absolute inset-0 grid place-items-center text-center">{status}</p>}
      </div>
      <div className="flex items-center gap-4 text-sm">
        <button type="button" disabled={!!status} className="cta-primary" onClick={() => {
          mixer.current.timeScale = paused ? 1 : 0;
          setPaused(!paused);
        }}>{paused ? "Reproducir" : "Pausar"}</button>
        <span>Arrastrá para girar</span>
      </div>
    </section>
  );
}
