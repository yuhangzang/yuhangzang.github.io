// Exports the 3D cabinet of the chess automaton as a GLB file, for Blender and other programs.
// Run `node scripts/willis-cabinet-glb.mjs` after changing assets/js/willis-cabinet/model.js, then render the
// picture with `blender -b --python-exit-code 1 -P scripts/willis-cabinet-render.py`; both files are committed.
import { writeFile } from 'node:fs/promises';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';
import { buildCabinet } from '../assets/js/willis-cabinet/model.js';

// The exporter reads blobs through this browser class, which Node lacks.
globalThis.FileReader ??= class { readAsArrayBuffer(blob) { blob.arrayBuffer().then(b => { this.result = b; this.onloadend?.(); }); } };

const { root, state, apply } = buildCabinet();
Object.assign(state, { A: 1, C: 1, G: 1, I: 0, flap: 0, crate: 0, player: 2 }); apply();
const extra = []; root.traverse(o => { if (o.userData.helper || o.isLight || !o.visible) extra.push(o); }); extra.forEach(o => o.removeFromParent());
root.scale.setScalar(.0254);   // inches to metres
const glb = await new GLTFExporter().parseAsync(root, { binary: true });
await writeFile(new URL('../static/imgs/translation/willis/cabinet-3d.glb', import.meta.url), Buffer.from(glb));
console.log(`cabinet-3d.glb: ${(glb.byteLength / 1024).toFixed(0)} KB`);
