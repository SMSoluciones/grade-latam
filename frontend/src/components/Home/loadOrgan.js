import * as THREE from "three";
import { MeshoptDecoder } from "three/examples/jsm/libs/meshopt_decoder.module.js";

// Relax the simplified STL surface once at load time, keeping its topology intact.
function smoothSurface(positions, indices) {
  const sums = new Float32Array(positions.length);
  const counts = new Uint32Array(positions.length / 3);
  for (let i = 0; i < indices.length; i += 3) {
    for (let corner = 0; corner < 3; corner++) {
      const vertex = indices[i + corner];
      const a = indices[i + (corner + 1) % 3] * 3;
      const b = indices[i + (corner + 2) % 3] * 3;
      counts[vertex] += 2;
      for (let k = 0; k < 3; k++) {
        sums[vertex * 3 + k] += positions[a + k] + positions[b + k];
      }
    }
  }
  for (let i = 0; i < positions.length; i++) {
    const count = counts[Math.floor(i / 3)];
    if (count) positions[i] += 0.48 * (sums[i] / count - positions[i]);
  }
}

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
  smoothSurface(positions, indices);
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  geometry.setIndex(new THREE.BufferAttribute(indices, 1));
  geometry.computeVertexNormals();
  geometry.computeBoundingSphere();
  return geometry;
}
