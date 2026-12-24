// Run from frontend with node scripts/optimize-organs.mjs after changing a source STL.
import { readFileSync, writeFileSync } from "node:fs";
import { MeshoptEncoder, MeshoptSimplifier } from "meshoptimizer";
import { STLLoader } from "three/examples/jsm/loaders/STLLoader.js";
import { mergeVertices } from "three/examples/jsm/utils/BufferGeometryUtils.js";

await Promise.all([MeshoptEncoder.ready, MeshoptSimplifier.ready]);
for (const [source, name, triangles] of [
  ["Heart", "heart", 65000],
  ["3D/Kidney", "kidney", 45000],
  ["3D/Brain", "brain", 95000],
  ["3D/liver", "liver", 30000],
]) {
  const data = readFileSync(`src/assets/${source}.stl`);
  const raw = new STLLoader().parse(new Uint8Array(data).buffer);
  raw.deleteAttribute("normal");
  const geometry = mergeVertices(raw, 0.00001);
  const positions = geometry.attributes.position.array;
  const [indices, error] = MeshoptSimplifier.simplify(
    new Uint32Array(geometry.index.array), positions, 3, triangles * 3, 0.002
  );
  const [remap, count] = MeshoptEncoder.reorderMesh(indices, true, true);
  // 14-bit coordinates in an aligned 8-byte record, normalized to a unit box.
  geometry.center();
  const scale = 16382 / MeshoptSimplifier.getScale(positions, 3);
  const packed = new Int16Array(count * 4);
  remap.forEach((dest, i) => {
    if (dest === 0xffffffff) return;
    for (let j = 0; j < 3; j++) {
      packed[dest * 4 + j] = Math.round(positions[i * 3 + j] * scale);
    }
  });
  const vertices = MeshoptEncoder.encodeVertexBuffer(new Uint8Array(packed.buffer), count, 8);
  const faces = MeshoptEncoder.encodeIndexBuffer(new Uint8Array(indices.buffer), indices.length, 4);
  const header = new Uint32Array([count, indices.length, vertices.length]);
  const output = new Uint8Array(header.byteLength + vertices.length + faces.length);
  output.set(new Uint8Array(header.buffer));
  output.set(vertices, header.byteLength);
  output.set(faces, header.byteLength + vertices.length);
  writeFileSync(`src/assets/organs/${name}.mesh`, output);
  console.log(name, raw.attributes.position.count / 3, indices.length / 3, count, error, data.length, output.length);
}
