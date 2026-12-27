// The interactive cabinet in chapter 4 of Willis's "Attempt to Analyse the Automaton Chess Player".
// loader.js imports this file only when the figure comes into view.
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { buildCabinet, SIZE } from './model.js';

// The exhibitor's routine (chapters 1 and 5). `state` lists what differs from a shut cabinet; `turn` is the cabinet's angle.
export const t = (zh, en) => document.documentElement.lang.startsWith('zh') ? zh : en;
const STEPS = [
    { title: t('准备就绪', 'Ready'), text: t('所有的门都关着。人已经坐在小柜后部，抬起假后壁，上身弯进大柜。', 'All the doors are shut. The player already sits at the back of the small cupboard, with the false back raised and his upper body bent into the large cupboard.'), state: { flap: 1, crate: 1, player: 1, pipe: 1 } },
    { title: t('打开 A 门，用蜡烛照', 'Open door A and hold up a candle'), text: t('小柜前后两扇门打开，隔板 I 也敞着。烛光穿过机件，观众以为里面藏不下人。', 'The front and back doors of the small cupboard are open, and so is screen I. Candle-light shines through the machinery, and the audience concludes that nobody can be hidden there.'), state: { A: 1, B: 1, I: 1, candle: 1, flap: 1, crate: 1, player: 1, pipe: 1 } },
    { title: t('锁上 B 门', 'Lock door B'), text: t('拿开蜡烛的那一刻，隔板 I 关上，B 门锁好。A 门照样敞着。', 'The moment the candle is taken away, screen I closes and door B is locked. Door A stays open.'), state: { A: 1, flap: 1, crate: 1, player: 1, pipe: 1 } },
    { title: t('拉开抽屉 G', 'Pull out drawer G'), text: t('看样子是取棋子，其实是留出时间：人缩回小柜，坐在机件后面，再放下假后壁。', 'He seems to be fetching the chessmen. In fact he is giving the player time to draw back into the small cupboard, sit up behind the machinery and lower the false back.'), state: { A: 1, G: 1, player: 2, pipe: 1 } },
    { title: t('打开大柜', 'Open the large cupboard'), text: t('C、D 两门打开，再照一次蜡烛。大柜里只有寥寥几件机件，任人细看。', 'Doors C and D are opened and the candle is held up again. There are only a few pieces of machinery in the large cupboard, and anyone may look closely.'), state: { A: 1, C: 1, D: 1, G: 1, player: 2, pipe: 1, candle: 1, candleX: 1 } },
    { title: t('转过柜子', 'Turn the chest round'), text: t('撩起衣服，打开躯干和大腿上的 E、F 两门。这时 B、D 两门是关着的。', 'The dress is lifted, and doors E and F in the trunk and thigh are opened. Doors B and D are now shut.'), state: { A: 1, C: 1, G: 1, E: 1, F: 1, robe: 1, player: 2, pipe: 1 }, turn: 1 },
    { title: t('关门，下棋', 'Shut the doors and play'), text: t('人坐到箱子 L 上，头和左臂伸进木像，透过背心看棋盘。拿走烟斗，对局开始。', 'The player sits on box L, with his head and left arm inside the figure, and watches the board through the waistcoat. The pipe is taken away and the game begins.'), state: { flap: 1, player: 3 } }
];
const VIEWS = { front: [0, .12], side: [-Math.PI / 2, .06], back: [Math.PI, .14], top: [0, 1.45], home: [-.52, .3] };
const CUTS = { front: { normal: [0, 0, -1], range: [-1, 29], start: 9.6 }, side: { normal: [-1, 0, 0], range: [-1, 48], start: 26 } };
const PAPER = '#fbf8f1';

function label(s) {
    const c = document.createElement('canvas'), n = 96; c.width = c.height = n;
    const g = c.getContext('2d'); g.beginPath(); g.arc(n / 2, n / 2, n / 2 - 5, 0, 7); g.fillStyle = '#fffdf6'; g.fill(); g.lineWidth = 5; g.strokeStyle = '#8a6d3b'; g.stroke();
    g.fillStyle = '#3b3226'; g.font = '700 58px Georgia, "Times New Roman", serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(s, n / 2, n / 2 + 4);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: t, transparent: true })); sprite.scale.setScalar(3.1); return sprite;
}

export function mount(host) {
    const $ = s => host.querySelector(s), stage = $('[data-stage]'), calm = matchMedia('(prefers-reduced-motion: reduce)');
    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.localClippingEnabled = true; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.setClearColor(PAPER); renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    const canvas = renderer.domElement; canvas.setAttribute('aria-hidden', 'true');
    const scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(30, 1, 10, 900), model = buildCabinet({ label });
    const turning = new THREE.Group(); turning.add(model.root); scene.add(turning);
    scene.add(new THREE.HemisphereLight('#fffaf0', '#a08a6a', 1.9));
    const sun = new THREE.DirectionalLight('#fff3dc', 2.3); sun.position.set(-45, 95, 80); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0006; sun.shadow.normalBias = .12; sun.shadow.radius = 5;
    Object.assign(sun.shadow.camera, { left: -100, right: 100, top: 90, bottom: -80, near: 20, far: 260 }); scene.add(sun);
    const fill = new THREE.DirectionalLight('#dfeaf5', .7); fill.position.set(60, 30, -60); scene.add(fill);
    const ground = new THREE.Mesh(new THREE.CircleGeometry(260, 48), new THREE.ShadowMaterial({ opacity: .16 })); ground.rotation.x = -Math.PI / 2; ground.receiveShadow = true; scene.add(ground);

    const controls = new OrbitControls(camera, canvas), target = new THREE.Vector3(1, 28, -3);
    Object.assign(controls, { enablePan: false, enableDamping: false, maxPolarAngle: Math.PI / 2 - .01, minDistance: 70, maxDistance: 300 });
    controls.target.copy(target); canvas.style.touchAction = 'pan-y';   // a vertical swipe still scrolls the page
    canvas.addEventListener('wheel', e => { if (!e.ctrlKey && !e.metaKey) e.stopImmediatePropagation(); }, { capture: true, passive: true });

    let queued = false, look = 'solid', step = 0, away = 0, tween = null;
    // Letters go with their parts: none for what has been cut away.
    const point = new THREE.Vector3(); let lettered = true;
    const tidy = () => { turning.updateMatrixWorld(); for (const l of model.letters) l.visible = lettered && model.cutPlane.distanceToPoint(l.getWorldPosition(point)) > 0; };
    const draw = () => { if (!queued) { queued = true; requestAnimationFrame(now => { queued = false; if (tween) tween(now); tidy(); renderer.render(scene, camera); if (tween) draw(); }); } };
    controls.addEventListener('change', draw);
    const distance = () => 152 * Math.max(1, 1.3 / camera.aspect);
    const place = (theta, phi, r = distance()) => { camera.position.set(target.x + r * Math.sin(theta) * Math.cos(phi), target.y + r * Math.sin(phi), target.z + r * Math.cos(theta) * Math.cos(phi)); controls.update(); };
    const spot = () => { const v = camera.position.clone().sub(target), r = v.length(); return [Math.atan2(v.x, v.z), Math.asin(v.y / r), r]; };
    // Move numbers from where they are to where they should be; at once when motion is unwelcome.
    const glide = (ms, frame) => {
        if (calm.matches) { frame(1); tween = null; draw(); return; }
        let t0; tween = now => { t0 ??= now; const t = Math.min(1, (now - t0) / ms); frame(t * t * (3 - 2 * t)); if (t === 1) tween = null; }; draw();
    };
    const facing = (theta, phi) => { const [a, b, r] = spot(), d = Math.atan2(Math.sin(theta - a), Math.cos(theta - a)), to = distance(); return t => place(a + d * t, b + (phi - b) * t, r + (to - r) * t); };

    const cut = () => {
        const c = CUTS[look], value = Number($('[data-depth]').value);
        if (!c) { model.cutPlane.normal.set(0, 0, -1); model.cutPlane.constant = 1e4; return; }
        // Clipping planes live in the room, so they turn together with the cabinet.
        const n = new THREE.Vector3(...c.normal), p = look === 'front' ? new THREE.Vector3(0, 0, SIZE.depth / 2 - value) : new THREE.Vector3(SIZE.width / 2 - value, 0, 0);
        turning.updateMatrixWorld(); model.cutPlane.setFromNormalAndCoplanarPoint(n.applyQuaternion(turning.quaternion), p.applyMatrix4(turning.matrixWorld));
    };
    const setLook = (name, move = true) => {
        look = name; const clear = name === 'clear', c = CUTS[name];
        for (const [k, m] of Object.entries(model.materials)) { if (k.startsWith('player') || k === 'glow') continue; m.transparent = clear; m.opacity = clear ? (k === 'brass' ? .5 : .13) : 1; m.depthWrite = !clear; m.needsUpdate = true; }
        model.ink.opacity = clear ? .4 : .55; model.cap.visible = !clear;
        for (const m of model.solids) m.castShadow = !clear;
        $('[data-cut]').hidden = !c;
        if (c) { const s = $('[data-depth]'); [s.min, s.max] = c.range; s.value = c.start; }
        for (const b of host.querySelectorAll('[data-look]')) b.setAttribute('aria-pressed', String(b.dataset.look === name));
        cut(); if (c && move) glide(700, facing(name === 'front' ? -.3 - away * Math.PI : Math.PI / 2 - .35 - away * Math.PI, .2)); else draw();
    };
    const go = (n, instant) => {
        step = n; const s = STEPS[n], from = { ...model.state }, to = Object.fromEntries(Object.keys(from).map(k => [k, s.state[k] ?? 0])), a = away, b = s.turn ?? 0;
        if (from.candle < .02) from.candleX = to.candleX;
        $('[data-count]').textContent = t(`第 ${n + 1} 步，共 ${STEPS.length} 步`, `Step ${n + 1} of ${STEPS.length}`); $('[data-title]').textContent = s.title; $('[data-text]').textContent = s.text;
        $('[data-prev]').disabled = n === 0; $('[data-next]').disabled = n === STEPS.length - 1;
        host.querySelectorAll('[data-step]').forEach((e, i) => e.setAttribute('aria-current', i === n ? 'step' : 'false'));
        const frame = t => { for (const k in to) model.state[k] = from[k] + (to[k] - from[k]) * t; model.apply(); away = a + (b - a) * t; turning.rotation.y = away * Math.PI; cut(); };
        if (instant) { frame(1); draw(); } else glide(1500, frame);
    };

    // A click on a door opens or shuts it.
    const ray = new THREE.Raycaster(), toggles = { A: 'A', C1: 'C', C2: 'C', B: 'B', D: 'D', E: 'E', F: 'F', G: 'G', U: 'U' }; let pressed = null;
    const hit = e => {
        const r = canvas.getBoundingClientRect(); ray.setFromCamera(new THREE.Vector2((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2), camera);
        for (const h of ray.intersectObject(model.root, true)) {
            if (!h.object.isMesh || h.object.userData.helper || model.cutPlane.distanceToPoint(h.point) < 0) continue;
            let shown = true, key = null; for (let o = h.object; o; o = o.parent) { shown &&= o.visible; for (const k in toggles) if (model.parts[k] === o) key = toggles[k]; }
            if (!shown) continue; if (key) return key; if (look !== 'clear') return null;
        }
        return null;
    };
    canvas.addEventListener('pointerdown', e => { pressed = [e.clientX, e.clientY]; });
    canvas.addEventListener('pointerup', e => {
        if (!pressed || Math.hypot(e.clientX - pressed[0], e.clientY - pressed[1]) > 5) return;
        const key = hit(e); if (!key || tween) return; const a = model.state[key], b = a > .5 ? 0 : 1; glide(600, t => { model.state[key] = a + (b - a) * t; model.apply(); });
    });
    canvas.addEventListener('pointermove', e => { if (e.pointerType === 'mouse' && !e.buttons) canvas.style.cursor = hit(e) ? 'pointer' : 'grab'; });

    $('[data-steps]').replaceChildren(...STEPS.map((s, i) => { const b = document.createElement('button'); b.type = 'button'; b.dataset.step = i; b.textContent = i + 1; b.setAttribute('aria-label', t(`第 ${i + 1} 步：${s.title}`, `Step ${i + 1}: ${s.title}`)); b.onclick = () => go(i); return b; }));
    $('[data-prev]').onclick = () => go(step - 1); $('[data-next]').onclick = () => go(step + 1);
    host.querySelectorAll('[data-look]').forEach(b => { b.onclick = () => setLook(b.dataset.look); });
    host.querySelectorAll('[data-view]').forEach(b => { b.onclick = () => glide(700, facing(...VIEWS[b.dataset.view])); });
    $('[data-depth]').oninput = () => { cut(); draw(); };
    $('[data-letters]').onchange = e => { lettered = e.target.checked; draw(); };
    const fit = () => { const w = stage.clientWidth, h = stage.clientHeight; if (!w || !h) return; const first = !canvas.width || camera.aspect === 1; renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix(); if (first) place(...VIEWS.home); draw(); };
    stage.append(canvas); new ResizeObserver(fit).observe(stage); go(0, true); setLook('solid', false); fit(); host.classList.add('is-ready');
    canvas.addEventListener('webglcontextlost', () => host.classList.remove('is-ready'));
    return { model, scene, camera, renderer, go, setLook, place, draw, steps: STEPS };
}
