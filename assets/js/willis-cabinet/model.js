// The cabinet of the Automaton Chess Player, built from Robert Willis's plates and text (1821).
// Units are inches. Positions are [x, d, h]: x from the left side seen from the front, d (depth) from
// the front, h (height) from the ground. Sizes were read off Plates 2-5 against their scales of feet;
// "text" marks a size Willis states in words, and "guess" marks what he does not give.
import * as THREE from 'three';

export const SIZE = {
    width: 48.6, depth: 30, top: 37.2, wall: .76,
    inner: [.76, 47.84],                      // text: the space behind the drawer is 3 ft 11 in long
    bottom: [2.3, 3.2], floor: [10.8, 11.4], ceiling: 36.2,
    partition: [16.6, 17.4], mechanism: 8.8,  // the machinery fills the small cupboard up to door I
    doorA: [2.7, 15.2], doorC: [18.1, 45.9], split: 33.2, door: [11.6, 33.6],
    doorB: [1.9, 8.9], doorD: [39.2, 45.8], back: [21.3, 32.7],
    drawer: 15.2,                             // text: leaves 1 ft 2 in behind it, 8 in high
    trunk: { x: [11.2, 23.2], h: [20.5, 35.5] }, // text: opening T is 1 ft wide and 1 ft 3 in high
    pivot: [28.4, 35.9], flap: 16.5, raised: 51.9 * Math.PI / 180, quadrant: 13
};
const S = SIZE, at = (x, d, h) => new THREE.Vector3(x - S.width / 2, h, S.depth / 2 - d);
const { lerp, clamp } = THREE.MathUtils;

// The hidden player in the three positions of Figs. 3-8, joint by joint.
const BODY = {
    1: { hip: [8, 22.5, 7.6], chest: [18.6, 23, 18.8], head: [30.5, 22, 22.5], kneeL: [26, 20.5, 7.6], footL: [44, 20.5, 5.4], kneeR: [26, 25.5, 7.4], footR: [44, 25.5, 5.4], elbowL: [27, 17.5, 16], handL: [33, 18.5, 14.5], elbowR: [25, 26, 15.5], handR: [31, 25.5, 14] },
    2: { hip: [6.4, 22, 7.2], chest: [6.8, 21.6, 20.5], head: [7.2, 20.4, 30], kneeL: [25.5, 20.5, 7.6], footL: [44, 20.5, 5.4], kneeR: [25.5, 25.5, 7.4], footR: [44, 25.5, 5.4], elbowL: [13, 21, 14.5], handL: [9.8, 15.5, 12.5], elbowR: [3.6, 17, 14], handR: [7, 14.6, 14] },
    3: { hip: [19.4, 23.5, 19.6], chest: [18, 33.4, 34.6], head: [17.6, 34.4, 43.8], kneeL: [12.6, 13.2, 20.4], footL: [12.4, 19.2, 5.6], kneeR: [6.4, 13.6, 20], footR: [5.6, 19.4, 5.6], elbowL: [28, 31, 44], handL: [33.7, 20.4, 41.8], elbowR: [12.8, 26.2, 26.6], handR: [18.4, 20.4, 25] }
};

const COLORS = { wood: '#c99a5b', trim: '#a87638', inside: '#5a4a3a', cut: '#f2dfb4', brass: '#c9a13b', dark: '#4a3a2a', cloth: '#7d6a58', box: '#b08a55', robe: '#d9e4e6', trousers: '#c3d0d4', skin: '#e6c6a0', red: '#b5533f', white: '#fbf6ea', player: '#d2492f', playerSkin: '#e8987f', glow: '#ffd36a' };

export function buildCabinet({ label = null } = {}) {
    const root = new THREE.Group(); root.name = 'Automaton Chess Player (after Willis, 1821)';
    const materials = {}, solids = [], cutPlane = new THREE.Plane(new THREE.Vector3(0, 0, -1), 1e4);
    // Case materials can turn see-through and can be cut; the hidden player never is.
    for (const [name, color] of Object.entries(COLORS)) {
        const mine = name.startsWith('player') || name === 'glow';
        materials[name] = new THREE.MeshStandardMaterial({ color, roughness: name === 'brass' ? .35 : .78, metalness: name === 'brass' ? .55 : 0, clippingPlanes: mine ? [] : [cutPlane] });
        materials[name].name = name;
    }
    materials.cloth.side = THREE.DoubleSide;
    materials.glow = new THREE.MeshBasicMaterial({ color: COLORS.glow, name: 'glow' });
    // Seen through a cut, the inner faces of a solid are painted flat, so boards look solid.
    const cap = new THREE.MeshBasicMaterial({ color: COLORS.cut, side: THREE.BackSide, clippingPlanes: [cutPlane] });
    const ink = new THREE.LineBasicMaterial({ color: '#3b2a18', transparent: true, opacity: .55, clippingPlanes: [cutPlane] });

    const add = (parent, name, geometry, material, { edges = true, capped = true } = {}) => {
        const mesh = new THREE.Mesh(geometry, materials[material]);
        mesh.name = name; mesh.castShadow = mesh.receiveShadow = true; parent.add(mesh); solids.push(mesh);
        if (capped) { const c = new THREE.Mesh(geometry, cap); c.userData.helper = 'cap'; mesh.add(c); }
        if (edges) { const e = new THREE.LineSegments(new THREE.EdgesGeometry(geometry, 28), ink); e.userData.helper = 'edges'; mesh.add(e); }
        return mesh;
    };
    const box = (parent, name, x, d, h, material, o) => {
        const g = new THREE.BoxGeometry(x[1] - x[0], h[1] - h[0], d[1] - d[0]);
        const c = at((x[0] + x[1]) / 2, (d[0] + d[1]) / 2, (h[0] + h[1]) / 2);
        g.translate(c.x, c.y, c.z);
        return add(parent, name, g, material, o);
    };
    // A board with rectangular holes. `plane` names its two long directions; `t` is its thickness.
    const board = (parent, name, plane, a, b, t, holes, material) => {
        const shape = new THREE.Shape([[a[0], b[0]], [a[1], b[0]], [a[1], b[1]], [a[0], b[1]]].map(p => new THREE.Vector2(...p)));
        for (const [ha, hb] of holes) shape.holes.push(new THREE.Path([[ha[0], hb[0]], [ha[0], hb[1]], [ha[1], hb[1]], [ha[1], hb[0]]].map(p => new THREE.Vector2(...p))));
        const g = new THREE.ExtrudeGeometry(shape, { depth: t[1] - t[0], bevelEnabled: false });
        const p = g.attributes.position;
        for (let i = 0; i < p.count; i++) {
            const u = p.getX(i), v = p.getY(i), w = p.getZ(i) + t[0];
            const q = plane === 'xh' ? at(u, w, v) : plane === 'dh' ? at(w, u, v) : at(u, v, w);
            p.setXYZ(i, q.x, q.y, q.z);
        }
        // Swapping axes mirrors the "xh" boards: turn their faces the right way round again.
        const flip = plane === 'xh';
        if (flip) for (const n of ['position', 'uv']) { const k = g.attributes[n]; for (let i = 0; i < k.count; i += 3) for (let c = 0; c < k.itemSize; c++) { const s = k.getComponent(i + 1, c); k.setComponent(i + 1, c, k.getComponent(i + 2, c)); k.setComponent(i + 2, c, s); } }
        g.computeVertexNormals();
        return add(parent, name, g, material);
    };
    // A group that turns about a point, built in cabinet coordinates.
    const hinge = (parent, name, p) => { const outer = new THREE.Group(), inner = new THREE.Group(); outer.name = name; outer.position.copy(at(...p)); inner.position.copy(outer.position).negate(); outer.add(inner); parent.add(outer); return [outer, inner]; };
    const rod = (parent, name, a, b, r, material, o = { edges: false, capped: false }) => {
        const p = at(...a), q = at(...b), g = new THREE.CapsuleGeometry(r, p.distanceTo(q), 6, 14);
        g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), q.clone().sub(p).normalize())); const m = p.clone().add(q).multiplyScalar(.5); g.translate(m.x, m.y, m.z);
        return add(parent, name, g, material, o);
    };
    const tube = (parent, name, pts, r, material) => add(parent, name, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => at(...p))), 40, r, 14), material, { edges: false });
    const ball = (parent, name, p, r, material) => { const g = new THREE.SphereGeometry(1, 28, 20); g.scale(...(Array.isArray(r) ? r : [r, r, r])); const c = at(...p); g.translate(c.x, c.y, c.z); return add(parent, name, g, material, { edges: false }); };
    const letters = [];
    const tag = (s, p, parent = root) => { if (!label) return; const l = label(s); l.position.copy(at(...p)); l.userData.helper = 'label'; parent.add(l); letters.push(l); };

    /* ---------- The case ---------- */
    const chest = new THREE.Group(); chest.name = 'Case'; root.add(chest);
    const [L, R] = S.inner, W = S.width, D = S.depth, w = S.wall;
    board(chest, 'Front frame', 'xh', [0, W], [S.bottom[0], S.ceiling], [0, w], [[S.doorA, S.door], [[S.doorC[0], S.doorC[1]], S.door], [[.8, W - .8], [3.2, 9.4]]], 'wood');
    board(chest, 'Back', 'xh', [0, W], [S.bottom[0], S.ceiling], [D - w, D], [[S.doorB, S.back], [S.trunk.x, S.trunk.h], [S.doorD, S.back]], 'wood');
    const U = { d: [12, 26], h: [4.4, 30] };   // guess: Willis only marks which side panel U is on
    board(chest, 'Left side', 'dh', [w, D - w], [S.bottom[0], S.ceiling], [0, w], [[U.d, U.h]], 'wood');
    box(chest, 'Right side', [R, W], [w, D - w], [S.bottom[0], S.ceiling], 'wood');
    box(chest, 'Bottom', [L, R], [w, D - w], S.bottom, 'wood');
    box(chest, 'Table top', [-2, W + 2], [-1.6, D], [S.ceiling, S.top], 'trim');
    box(chest, 'Moulding, front', [-1, W + 1], [-.8, 0], [35.2, S.ceiling], 'trim');
    box(chest, 'Moulding, left', [-1, 0], [0, D], [35.2, S.ceiling], 'trim');
    box(chest, 'Moulding, right', [W, W + 1], [0, D], [35.2, S.ceiling], 'trim');
    for (const x of [1.4, W - 1.4]) for (const d of [1.4, D - 1.4]) { ball(chest, 'Castor', [x, d, 1], 1, 'dark'); rod(chest, 'Castor stem', [x, d, 1.4], [x, d, 2.2], .5, 'dark'); }
    const slide = new THREE.Group(); slide.name = 'U: sliding panel'; chest.add(slide);
    board(slide, 'U', 'dh', U.d, U.h, [.08, w - .08], [], 'trim'); tag('U', [-1.4, 19, 17], slide);

    /* ---------- Inside: floors, partition, screen I ---------- */
    const boxL = [17.5, 22.7], under = [[17.9, 22.3], [17, 27.8]];
    board(chest, 'Floor of the great cupboard', 'xd', [S.partition[0], R], [w, D - w], S.floor, [under], 'inside');
    box(chest, 'Floor of the small cupboard', [L, S.partition[0]], [w, S.mechanism + .5], S.floor, 'inside');
    const seam = 15.4;                         // the cloth part of the partition starts here
    box(chest, 'Partition', S.partition, [w, seam], [S.floor[1], S.ceiling], 'inside');
    const screen = [2.7, 13.6];
    board(chest, 'Frame of screen I', 'xh', [L, S.partition[0]], [S.floor[1], S.ceiling], [S.mechanism, S.mechanism + .5], [[screen, [11.6, 34.6]]], 'inside');
    const [doorI, inI] = hinge(chest, 'I: screen', [screen[0], S.mechanism + .5, 0]);
    box(inI, 'I', screen, [S.mechanism + .05, S.mechanism + .45], [11.7, 34.5], 'inside'); tag('I', [8, 9.8, 29], inI);
    tag('K', [8, 21, 11.4]); tag('O', [34, 23, 7]);

    /* ---------- The machinery H ---------- */
    const gears = new THREE.Group(); gears.name = 'H: machinery'; chest.add(gears);
    const wheel = (x, d, h, r) => {
        const g = new THREE.Group(); g.position.copy(at(x, d, h)); gears.add(g);
        add(g, 'Wheel', new THREE.TorusGeometry(r, .22, 8, 40), 'brass', { edges: false, capped: false });
        for (let i = 0; i < 3; i++) { const s = new THREE.BoxGeometry(r * 2, .22, .16); s.rotateZ(i * Math.PI / 3); add(g, 'Spoke', s, 'brass', { edges: false, capped: false }); }
        const n = Math.round(r * 9), t = new THREE.BoxGeometry(.26, .4, .3);
        for (let i = 0; i < n; i++) { const c = t.clone(); c.translate(0, r + .32, 0); c.rotateZ(i * 2 * Math.PI / n); add(g, 'Tooth', c, 'brass', { edges: false, capped: false }); }
        g.userData.r = r; return g;
    };
    const wheels = [wheel(6.4, 3, 29, 3.3), wheel(11.4, 3.6, 25.4, 2.4), wheel(6.6, 4.4, 22.4, 2.6), wheel(12, 5.4, 30.6, 2), wheel(4.6, 6.2, 26, 2.2), wheel(11.6, 6.4, 20.6, 3), wheel(5.2, 7, 19.6, 2.4), wheel(13.6, 2.6, 22, 1.5), wheel(9, 7.4, 17.4, 2), wheel(9.4, 7.2, 24.6, 2.6)];
    for (const [a, b] of [[[1, 3, 20], [16.4, 3, 20]], [[1, 5, 32.6], [16.4, 5, 32.6]], [[8.8, 6, 18.4], [8.8, 6, 35.6]], [[14.6, 4, 18.4], [14.6, 4, 35.6]], [[1, 7, 24], [16.4, 7, 28]]]) rod(gears, 'Bar', a, b, .18, 'brass');
    rod(gears, 'Barrel', [4.6, 4.2, 14.6], [13.2, 4.2, 14.6], 2.1, 'brass');
    for (let i = 0; i < 11; i++) rod(gears, 'Key', [3.6 + i * 1.08, 3.4, 17.2], [3.6 + i * 1.08, 3.4, 19.4], .16, 'white');
    rod(gears, 'Drum through the partition', [15, 6.4, 16.6], [19, 6.4, 16.6], 1.3, 'dark'); tag('H', [8.8, 1.6, 17.6]);

    /* ---------- Front doors, back doors, drawer ---------- */
    const parts = {}, panelled = (g, x, h, d, o = 1.9) => box(g, 'Panel', [x[0] + o, x[1] - o], d, [h[0] + o, h[1] - o], 'trim');
    const frontDoor = (key, name, x, side) => {
        const [g, i] = hinge(chest, name, [x[side], 0, 0]);
        box(i, name, x, [-.06, w - .06], S.door, 'wood'); panelled(i, x, S.door, [-.2, 0]);
        ball(i, 'Keyhole', [side ? x[0] + 1 : x[1] - 1, -.2, 22], [.35, .7, .12], 'brass'); parts[key] = g; return i;
    };
    tag('A', [9, -1.2, 24], frontDoor('A', 'A: front door of the small cupboard', S.doorA, 0));
    tag('C', [25.6, -1.2, 24], frontDoor('C1', 'C: left door of the great cupboard', [S.doorC[0], S.split], 0));
    tag('C', [39.6, -1.2, 24], frontDoor('C2', 'C: right door of the great cupboard', [S.split, S.doorC[1]], 1));
    for (const [key, x, what] of [['B', S.doorB, 'small'], ['D', S.doorD, 'great']]) {   // hung from the top edge
        const [g, i] = hinge(chest, `${key}: back door of the ${what} cupboard`, [x[0], D, S.back[1]]);
        box(i, key, [x[0] - .4, x[1] + .4], [D, D + .6], [S.back[0] - .4, S.back[1] + .3], 'trim'); tag(key, [(x[0] + x[1]) / 2, D + 1.8, 26], i); parts[key] = g;
    }
    const drawer = new THREE.Group(); drawer.name = 'G: drawer'; chest.add(drawer);
    const dx = [1, W - 1], dh = [3.4, 9.2];
    box(drawer, 'Drawer front', [.8, W - .8], [-.15, .7], [3.3, 9.3], 'wood'); box(drawer, 'Drawer back', dx, [S.drawer - .6, S.drawer], [dh[0], 9], 'box');
    box(drawer, 'Drawer bottom', dx, [.7, S.drawer - .6], [dh[0], 3.9], 'box'); for (const x of [[dx[0], dx[0] + .6], [dx[1] - .6, dx[1]]]) box(drawer, 'Drawer side', x, [.7, S.drawer - .6], [3.9, 9], 'box');
    for (const x of [[2.6, 22.2], [26.4, 46]]) { box(drawer, 'Panel', x, [-.3, -.15], [4.6, 8], 'trim'); const m = (x[0] + x[1]) / 2; tube(drawer, 'Handle', [[m - 2, -.4, 6.9], [m - 1, -1.1, 5.9], [m + 1, -1.1, 5.9], [m + 2, -.4, 6.9]], .2, 'dark'); }
    tag('G', [24.3, -1.6, 6.3], drawer);

    /* ---------- The great cupboard: false back P-Q, cloth R, boxes L and M ---------- */
    const [flap, inFlap] = hinge(chest, 'P-Q: false back', [0, ...S.pivot]);
    const foot = S.pivot[1] - S.flap;
    board(inFlap, 'P-Q', 'xh', [17.7, 47.5], [foot, S.pivot[1]], [S.pivot[0], S.pivot[0] + .5], [[S.doorD, S.back]], 'inside');
    const quadrant = (x, s) => {
        const r = S.quadrant, q = new THREE.Shape(); q.moveTo(0, 0); q.lineTo(r, 0); q.absarc(0, 0, r, 0, Math.PI / 2, false); q.lineTo(0, 0);
        const hole = new THREE.Path(), k = 1.3, e = Math.acos(k / (r - k)); hole.moveTo(k, k); hole.lineTo(k, (r - k) * Math.sin(e)); hole.absarc(0, 0, r - k, e, Math.PI / 2 - e, true); hole.lineTo(k, k); q.holes.push(hole);
        const g = new THREE.ExtrudeGeometry(q, { depth: .7, bevelEnabled: false, curveSegments: 28 });
        // Lay it flat with its corner at the back wall: x to the side, depth towards the front.
        g.applyMatrix4(new THREE.Matrix4().makeBasis(new THREE.Vector3(s, 0, 0), new THREE.Vector3(0, 0, 1), new THREE.Vector3(0, -s, 0)));
        const c = at(x, S.pivot[0], foot + (s > 0 ? .9 : .2)); g.translate(c.x, c.y, c.z);
        add(inFlap, 'Quadrant', g, 'brass');
        const a = s > 0 ? [[x + .8, 27.6, foot + 1.3], [x + 11.6, 16.6, foot + 1.3]] : [[x - .8, 27.6, foot + 1.3], [x - 13.4, 19.8, foot + 1.3]];
        rod(inFlap, 'Arm', ...a, .42, 'brass');
    };
    quadrant(17.8, 1); quadrant(47.4, -1);
    tube(inFlap, 'Hanging loop', [[26.8, 26.5, foot], [27.4, 26.5, foot - 3.2], [32.2, 26.5, foot - 3.9], [37, 26.5, foot - 3.2], [37.6, 26.5, foot]], .22, 'brass');
    tag('P', [34, 27.4, foot + 3], inFlap); tag('Q', [34, 27.2, 34.8], inFlap);
    // The cloth R, as a fan of three triangles that folds up with the false back.
    const down = [[29.2, 36.1], [seam, 36.1], [seam, 11.5], [22, 11.5], [29.2, 11.5]], up = [[28.5, 36], [seam, 36.1], [14.2, 25], [16.6, 17], [16.8, 26.6]];
    const clothGeometry = new THREE.BufferGeometry(); clothGeometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array(15), 3)); clothGeometry.setIndex([0, 1, 2, 0, 2, 3, 0, 3, 4]);
    const cloth = new THREE.Mesh(clothGeometry, materials.cloth); cloth.name = 'R: cloth part of the partition'; cloth.receiveShadow = true; chest.add(cloth); solids.push(cloth);
    const inR = new THREE.Group(); chest.add(inR); tag('R', [18.2, 22, 25], inR);
    const inS = new THREE.Group(); chest.add(inS); tag('S', [17, 22, 19], inS);
    const crate = new THREE.Group(); crate.name = 'L: box'; crate.position.copy(at(20.1, 22.4, S.floor[1])); chest.add(crate);
    const crateBox = new THREE.BoxGeometry(boxL[1] - boxL[0], 5, 12); crateBox.translate(0, 2.5, 0); add(crate, 'L', crateBox, 'box');
    if (label) { const l = label('L'); l.position.set(0, 3, 6.8); l.userData.helper = 'label'; crate.add(l); letters.push(l); }
    box(chest, 'M: box', [43.1, 47.7], [18.8, 28], [S.floor[1], 14.2], 'box'); tag('M', [45.4, 17.8, 13]);

    /* ---------- The figure ---------- */
    const seat = new THREE.Group(); seat.name = 'Seat and trunk'; root.add(seat);
    box(seat, 'Seat', [9.8, 31.9], [D, 45.3], [18.6, 20.9], 'trim');
    for (const x of [12, 29.6]) { const g = new THREE.LatheGeometry([[0, 0], [1, 0], [1.3, 1], [1.1, 2], [1.9, 10], [2.1, 11.5], [2.1, 13], [1.2, 13.6], [1.2, 15], [1.9, 15.6], [1.9, 18.6], [0, 18.6]].map(p => new THREE.Vector2(...p)), 24); const c = at(x, 41, 0); g.translate(c.x, c.y, c.z); add(seat, 'Leg of the seat', g, 'trim', { edges: false }); }
    const TX = [11, 24.6], TD = 38.4;
    board(seat, 'Trunk, back', 'xh', TX, [20.9, 43], [TD - .6, TD], [[[12.6, 23], [21.8, 33.6]]], 'box');
    for (const x of [[TX[0], TX[0] + .6], [TX[1] - .6, TX[1]]]) box(seat, 'Trunk, side', x, [D, TD - .6], [20.9, 43], 'box');
    const arch = [[33.4, 21], [33.4, 27.5], [35.2, 29.2], [35.2, 31.4], [37.6, 34]], np = [], x0 = TX[0] + .6, x1 = TX[1] - .6;
    for (let i = 0; i < arch.length - 1; i++) { const [a, b] = [arch[i], arch[i + 1]], q = [at(x0, ...a), at(x1, ...a), at(x1, ...b), at(x0, ...b)]; for (const k of [0, 1, 2, 0, 2, 3]) np.push(...q[k].toArray()); }
    const inner = new THREE.BufferGeometry(); inner.setAttribute('position', new THREE.Float32BufferAttribute(np, 3)); inner.computeVertexNormals();
    const boxN = new THREE.Mesh(inner, materials.cloth); boxN.name = 'N: inner box'; seat.add(boxN); solids.push(boxN); tag('N', [18, 36.6, 25]);
    const [doorE, inE] = hinge(seat, 'E: door in the trunk', [12.6, TD, 0]); box(inE, 'E', [12.6, 23], [TD - .2, TD + .3], [21.8, 33.6], 'trim'); tag('E', [17.8, TD + 1.6, 27], inE); parts.E = doorE;
    const figure = new THREE.Group(); figure.name = 'The Turk'; root.add(figure);
    const robe = new THREE.Group(); robe.name = 'Robe'; figure.add(robe);
    const skirt = new THREE.CylinderGeometry(9, 10.4, 25, 48, 24, true); skirt.scale(1, 1, .76);
    {   // It hangs round the trunk, and lies flat against the back of the chest.
        const c = at(17.9, 33.7, 33.4), p = skirt.attributes.position; skirt.translate(c.x, c.y, c.z);
        for (let i = 0; i < p.count; i++) p.setZ(i, Math.min(p.getZ(i), S.depth / 2 - D + (p.getY(i) > S.top ? .9 : -.1))); skirt.computeVertexNormals();
    }
    const gown = add(robe, 'Gown', skirt, 'robe', { edges: false, capped: false });
    ball(figure, 'Shoulders', [18, 34.8, 44.6], [9.6, 5.2, 4.8], 'robe'); for (const x of [10.4, 25.8]) ball(figure, 'Armpit', [x, 33.4, 42], [3.6, 3.8, 4.4], 'robe'); ball(figure, 'Neck', [18.7, 34.4, 47.8], [2.2, 2.6, 2.2], 'skin');
    ball(figure, 'Head', [18.7, 34.2, 51.8], [2.9, 4, 3.4], 'skin'); ball(figure, 'Beard', [18.7, 32, 49.4], [2.4, 2, 1.6], 'dark'); ball(figure, 'Nose', [18.7, 30.7, 51.6], [.4, .9, .6], 'skin');
    for (const s of [-1, 1]) ball(figure, 'Eye', [18.7 + s * 1.2, 31.1, 52.4], .32, 'dark');
    for (const [tilt, r, t] of [[.3, 3.1, 1.55], [-.26, 3.2, 1.5], [.04, 3.4, 1.3]]) { const g = new THREE.TorusGeometry(r, t, 16, 44); g.rotateX(Math.PI / 2 + .12); g.rotateZ(tilt); const c = at(18.7, 34.4, 56.4); g.translate(c.x, c.y, c.z); add(figure, 'Turban', g, 'white', { edges: false }); }
    { const g = new THREE.CylinderGeometry(2.5, 3, 5.4, 28), c = at(18.7, 34.4, 58.1); g.translate(c.x, c.y, c.z); add(figure, 'Cap', g, 'red', { edges: false }); }
    tube(figure, 'Right sleeve', [[11, 34.6, 45], [5.4, 30.5, 41.6], [6.6, 25, 39.6], [11.4, 21.6, 39.2]], 2.1, 'robe'); ball(figure, 'Right hand', [13.4, 20.6, 38.6], [1.8, .9, 1.4], 'skin');
    tube(figure, 'Left sleeve', [[25, 34.6, 45.2], [29, 29.6, 43.8], [32.4, 23, 42.6], [34.6, 18.6, 41]], 2.9, 'robe'); ball(figure, 'Left hand', [35.6, 16.8, 39.8], [1.3, 1.6, 1.7], 'skin');
    tube(figure, 'Leg', [[25.4, 37.6, 24.4], [30, 40.5, 25], [35, 41, 23.4], [35, 39.6, 14], [34.4, 38.6, 5]], 2.5, 'trousers'); tube(figure, 'Leg, crossed', [[25.4, 42, 25.8], [30, 44, 27.4], [36.4, 45.8, 25.4], [40, 48, 18], [42.6, 50, 11.6]], 2.4, 'trousers');
    ball(figure, 'Foot', [34.4, 36.8, 2.4], [1.4, 1.2, 2.8], 'red'); ball(figure, 'Foot', [43.4, 51.4, 9.4], [1.3, 2.6, 1.3], 'red');
    const [doorF, inF] = hinge(figure, 'F: door in the thigh', [27, 46.2, 27.4]); box(inF, 'F', [27, 32], [46.2, 46.6], [25.4, 29], 'trim'); tag('F', [29.5, 47.8, 27.2], inF); parts.F = doorF;
    const cushion = add(figure, 'Cushion', (() => { const g = new THREE.SphereGeometry(1, 28, 16); g.scale(5, 1.3, 3.2); const c = at(36.4, 20.4, 38.2); g.translate(c.x, c.y, c.z); return g; })(), 'red', { edges: false, capped: false });
    const pipe = new THREE.Group(); pipe.name = 'Pipe'; figure.add(pipe); rod(pipe, 'Stem', [16.5, 24.5, 44], [60, 10.4, 38], .32, 'dark'); rod(pipe, 'Bowl', [60, 10.4, 37.6], [60, 10.4, 40], .8, 'dark');
    // guess: Willis shows the board in perspective only (Fig. 1).
    const chess = new THREE.Group(); chess.name = 'Chessboard'; chest.add(chess);
    for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) box(chess, 'Square', [15.9 + i * 2.1, 18 + i * 2.1], [1.4 + j * 2.1, 3.5 + j * 2.1], [S.top, S.top + .12], (i + j) % 2 ? 'dark' : 'white', { edges: false, capped: false });

    /* ---------- The hidden player ---------- */
    const player = new THREE.Group(); player.name = 'Hidden player'; root.add(player);
    const part = (g, m) => { const mesh = new THREE.Mesh(g, materials[m]); mesh.castShadow = true; player.add(mesh); return mesh; };
    const sphere = new THREE.SphereGeometry(1, 24, 18);
    const bones = [['hip', 'chest', 4.1, 4.7], ['hipL', 'kneeL', 2.4, 2], ['kneeL', 'footL', 1.9, 1.4], ['hipR', 'kneeR', 2.4, 2], ['kneeR', 'footR', 1.9, 1.4], ['shoulderL', 'elbowL', 1.7, 1.4], ['elbowL', 'handL', 1.4, 1.1], ['shoulderR', 'elbowR', 1.7, 1.4], ['elbowR', 'handR', 1.4, 1.1], ['chest', 'head', 1.8, 1.7]]
        .map(([a, b, r, s]) => ({ a, b, mesh: part(new THREE.CylinderGeometry(s, r, 1, 20, 1, true), 'player') }));
    const joints = Object.entries({ hip: 4.1, chest: 4.7, hipL: 2.4, hipR: 2.4, kneeL: 2, kneeR: 2, footL: 1.7, footR: 1.7, shoulderL: 1.8, shoulderR: 1.8, elbowL: 1.4, elbowR: 1.4 }).map(([k, r]) => { const m = part(sphere, 'player'); m.scale.setScalar(r); return [k, m]; });
    const skin = Object.entries({ head: [3.1, 3.9, 3.4], handL: [1.3, 1.3, 1.3], handR: [1.3, 1.3, 1.3] }).map(([k, r]) => { const m = part(sphere, 'playerSkin'); m.scale.set(...r); return [k, m]; });
    const candle = new THREE.Group(); candle.name = 'Candle'; root.add(candle);
    { const g = new THREE.CylinderGeometry(.6, .6, 5, 16); g.translate(0, -4, 0); const m = new THREE.Mesh(g, materials.white); candle.add(m); const fl = new THREE.Mesh(sphere, materials.glow); fl.scale.set(.6, 1.5, .6); candle.add(fl); }
    const flame = new THREE.PointLight(COLORS.glow, 0, 70, 1.4); candle.add(flame);

    /* ---------- Moving it ---------- */
    const pose = v => {
        const i = clamp(Math.floor(v), 1, 2), t = clamp(v - i, 0, 1), J = {};
        for (const k of Object.keys(BODY[1])) J[k] = at(...BODY[i][k].map((n, j) => lerp(n, BODY[i + 1][k][j], t)));
        // Hips and shoulders sit across the line of the trunk.
        const trunk = J.chest.clone().sub(J.hip).normalize(), knees = J.kneeL.clone().sub(J.kneeR);
        const across = knees.clone().sub(trunk.clone().multiplyScalar(knees.dot(trunk))).normalize();
        J.hipL = J.hip.clone().addScaledVector(across, 1.9); J.hipR = J.hip.clone().addScaledVector(across, -1.9);
        const arms = J.elbowL.clone().sub(J.elbowR), wide = arms.clone().sub(trunk.clone().multiplyScalar(arms.dot(trunk))).normalize(), top = J.chest.clone().addScaledVector(trunk, 1.6);
        J.shoulderL = top.clone().addScaledVector(wide, 4.2); J.shoulderR = top.clone().addScaledVector(wide, -4.2);
        const Y = new THREE.Vector3(0, 1, 0);
        for (const { a, b, mesh } of bones) { const d = J[b].clone().sub(J[a]), n = d.length(); mesh.position.copy(J[a]).addScaledVector(d, .5); mesh.scale.set(1, n, 1); mesh.quaternion.setFromUnitVectors(Y, d.normalize()); }
        for (const [k, m] of [...joints, ...skin]) m.position.copy(J[k]);
    };
    // Everything that moves, as numbers from 0 to 1 (player: position 1 to 3).
    const state = { A: 0, B: 0, C: 0, D: 0, E: 0, F: 0, G: 0, I: 0, U: 0, flap: 1, crate: 1, player: 1, robe: 0, pipe: 1, candle: 0, candleX: 0 };
    const apply = () => {
        parts.A.rotation.y = -2.05 * state.A; parts.C1.rotation.y = -1.75 * state.C; parts.C2.rotation.y = 2.05 * state.C;
        parts.B.rotation.x = 1.45 * state.B; parts.D.rotation.x = 1.45 * state.D; parts.E.rotation.y = 1.9 * state.E; parts.F.rotation.x = 1.6 * state.F;
        doorI.rotation.y = 1.13 * state.I; drawer.position.z = 11 * state.G; slide.position.z = -13.4 * state.U; slide.position.x = -.8 * Math.min(1, state.U * 8);
        flap.rotation.x = -S.raised * state.flap;
        crate.rotation.y = Math.PI / 2 * state.crate; crate.position.copy(at(lerp(20.1, 24, state.crate), lerp(22.4, 14.6, state.crate), S.floor[1]));
        const p = clothGeometry.attributes.position;
        down.forEach((q, i) => { const c = at(17, lerp(q[0], up[i][0], state.flap), lerp(q[1], up[i][1], state.flap)); p.setXYZ(i, c.x, c.y, c.z); }); p.needsUpdate = true; clothGeometry.computeVertexNormals(); clothGeometry.computeBoundingSphere();
        inR.visible = state.flap < .5; inS.visible = state.flap >= .5;
        robe.visible = state.robe < .5; pipe.visible = state.pipe > .5; candle.visible = state.candle > .02; flame.intensity = 900 * state.candle;
        candle.position.copy(at(state.candleX ? 42.5 : 5.4, 36, 27)); pose(state.player);
    };
    apply();
    return { root, state, apply, parts: { ...parts, G: drawer, U: slide }, materials, ink, cap, cutPlane, letters, figure, player, gown, cushion, wheels, solids };
}
