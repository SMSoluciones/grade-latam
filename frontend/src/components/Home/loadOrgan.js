import * as THREE from "three";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";

// Layout written by scripts/optimize-organs.mjs.
export async function loadOrgan({ url, fitSize }, signal) {
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  const [buffer] = await Promise.all([response.arrayBuffer(), MeshoptDecoder.ready]);
  signal.throwIfAborted();
  const [count, indexCount, vertexBytes] = new Uint32Array(buffer, 0, 3);
  if (!count || count > 65535 || indexCount > 1000000 || vertexBytes + 12 >= buffer.byteLength) {
    throw new Error("Invalid organ mesh");
  }
  const packed = new Int16Array(count * 4);
  const indices = new Uint16Array(indexCount);
  MeshoptDecoder.decodeVertexBuffer(new Uint8Array(packed.buffer), count, 8,
    new Uint8Array(buffer, 12, vertexBytes));
  MeshoptDecoder.decodeIndexBuffer(new Uint8Array(indices.buffer), indexCount, 2,
    new Uint8Array(buffer, 12 + vertexBytes));

  const positions = new Float32Array(count * 3);
  const scale = fitSize / 16382;
  for (let i = 0; i < count; i++) {
    for (let j = 0; j < 3; j++) {
      positions[i * 3 + j] = packed[i * 4 + j] * scale;
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setIndex(new THREE.BufferAttribute(indices, 1));
  geometry.computeVertexNormals();
  geometry.computeBoundingSphere();
  return geometry;
}
