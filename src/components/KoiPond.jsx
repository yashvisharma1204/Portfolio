import React, { useEffect, useRef } from 'react';

// Animated pixel-art koi pond. Renders at cell resolution into a small canvas
// and is scaled up with `image-rendering: pixelated`, so each cell stays crisp.
const COLS = 200;
const ROWS = 100; // 2:1 (12 x 6) aspect ratio
const LEVELS = 8;
const FISH_COUNT = 6;
const PAD_COUNT = 6;
const STEP = 1 / 60; // simulation timestep (seconds)
const RIPPLE_LIFE = 1.6; // seconds

const STOPS = [
    [10, 70, 150],
    [20, 95, 185],
    [40, 130, 215],
    [74, 165, 235],
    [150, 205, 247],
];
const SHADES = Array.from({ length: LEVELS }, (_, i) => {
    const p = (i / (LEVELS - 1)) * (STOPS.length - 1);
    const k = Math.min(STOPS.length - 2, Math.floor(p));
    const f = p - k;
    return STOPS[k].map((c, j) => Math.round(c + (STOPS[k + 1][j] - c) * f));
});
const FOAM = [255, 255, 255];

const FISH_COL = {
    body: [255, 106, 0],
    dark: [215, 72, 0],
    fin: [255, 165, 70],
    white: [255, 245, 235],
    eye: [0, 0, 0],
};
const PAD_COL = {
    pad: [62, 150, 62],
    padDark: [38, 110, 45],
    padLight: [110, 190, 85],
    vein: [140, 205, 110],
    petal: [255, 170, 200],
    petalDark: [235, 120, 160],
    center: [255, 215, 60],
};

const BODY_R = [1.8, 2.7, 3.3, 3.6, 3.5, 3.1, 2.7, 2.2, 1.8, 1.5, 1.3];
const MIN_R = 1.05; // never thinner than ~1 cell, so the tail stays connected
const SEG_LEN = 1.9; // spacing between body segments, in cells (times fish size)
const SCARE_R = 55; // how far (in cells) a tap scares fish

function water(x, y, t) {
    const v =
        Math.sin(x * 0.065 + t * 0.5) +
        Math.sin(y * 0.085 - t * 0.4) +
        Math.sin((x + y) * 0.035 + t * 0.3) +
        Math.sin(Math.hypot(x - COLS / 2, y - ROWS / 2) * 0.075 - t * 0.6) +
        0.5 * Math.sin(x * 0.15 + y * 0.12 + t * 0.8);
    const f =
        Math.sin(x * 0.2 + t * 0.9) * Math.sin(y * 0.17 - t * 0.7) + Math.sin((x - y) * 0.055 + t * 0.2);
    if (f > 1.5) return FOAM;
    const c = Math.abs(Math.sin(x * 0.09 + Math.sin(y * 0.08 + t * 0.6) * 2 + t * 0.4));
    let n = (v + 4.5) / 9;
    if (c < 0.05) n += 0.25;
    return SHADES[Math.max(0, Math.min(LEVELS - 1, Math.floor(n * LEVELS)))];
}

function disc(cx, cy, r, put, col) {
    const R = Math.ceil(r);
    for (let dy = -R; dy <= R; dy++)
        for (let dx = -R; dx <= R; dx++)
            if (dx * dx + dy * dy <= r * r) put(Math.round(cx + dx), Math.round(cy + dy), col(dx, dy, r));
}

class Koi {
    constructor(seed) {
        this.seed = seed;
        this.x = 20 + Math.random() * (COLS - 40);
        this.y = 15 + Math.random() * (ROWS - 30);
        this.a = Math.random() * Math.PI * 2;
        this.speed = 0.22 + Math.random() * 0.12;
        this.size = 0.75 + Math.random() * 0.4;
        this.pattern = Math.random() * 10;
        this.hist = [];
        this.boost = 1; // speed multiplier, spikes when scared then decays
        this.flee = null; // heading to turn towards while fleeing
        this.fleeSteps = 0;
        this.startle = 0; // steps of near-stop "freeze" before darting
        this.phase = Math.random() * 10; // swim (tail-beat) phase, advanced each step
        this.seg = SEG_LEN * this.size; // body segment spacing (cells)
        for (let k = 0; k < 140; k++) this.step(0);
    }

    // React to a tap at (px, py): fish nearby turn away and dart off.
    scare(px, py) {
        const d = Math.hypot(this.x - px, this.y - py);
        if (d > SCARE_R) return;
        const strength = 1 - d / SCARE_R;
        this.flee = Math.atan2(this.y - py, this.x - px) + (Math.random() - 0.5) * 0.6;
        this.startle = 6 + Math.round(strength * 6);
        this.fleeSteps = this.startle + 30 + Math.round(strength * 20);
        this.boost = Math.max(this.boost, 2 + strength * 2);
    }

    step(t) {
        if (this.fleeSteps > 0) {
            let d = this.flee - this.a;
            d = Math.atan2(Math.sin(d), Math.cos(d));
            this.a += d * 0.25;
            this.fleeSteps--;
        } else {
            this.a += Math.sin(t * 0.6 + this.seed * 7) * 0.025;
        }
        let move = this.speed;
        if (this.startle > 0) {
            this.startle--;
            move *= 0.1; // brief freeze while it turns
        } else {
            move *= this.boost;
            this.boost = 1 + (this.boost - 1) * 0.965;
        }
        this.phase += STEP * (1 + (this.boost - 1) * 0.6);
        const m = 18;
        if (this.x < m || this.x > COLS - m || this.y < m || this.y > ROWS - m) {
            let d = Math.atan2(ROWS / 2 - this.y, COLS / 2 - this.x) - this.a;
            d = Math.atan2(Math.sin(d), Math.cos(d));
            this.a += d * 0.06;
        }
        this.x += Math.cos(this.a) * move;
        this.y += Math.sin(this.a) * move;
        this.hist.unshift({ x: this.x, y: this.y, a: this.a });
        if (this.hist.length > 600) this.hist.pop();
    }

    // Body points spaced by distance along the swim path (not by frame), so the
    // fish keeps its shape whether it is stopped, cruising or darting.
    spinePoints(n) {
        const out = [];
        const H = this.hist;
        let acc = 0;
        let j = 0;
        for (let i = 0; i < n; i++) {
            const target = i * this.seg;
            while (j < H.length - 1) {
                const d = Math.hypot(H[j].x - H[j + 1].x, H[j].y - H[j + 1].y);
                if (acc + d >= target) {
                    const u = d ? (target - acc) / d : 0;
                    out.push({
                        x: H[j].x + (H[j + 1].x - H[j].x) * u,
                        y: H[j].y + (H[j + 1].y - H[j].y) * u,
                        a: d ? Math.atan2(H[j].y - H[j + 1].y, H[j].x - H[j + 1].x) : H[j].a,
                    });
                    break;
                }
                acc += d;
                j++;
            }
            if (out.length <= i) {
                // ran out of history: extend straight back from the last point
                const L = out[out.length - 1] || H[H.length - 1];
                out.push({ x: L.x - Math.cos(L.a) * this.seg, y: L.y - Math.sin(L.a) * this.seg, a: L.a });
            }
        }
        return out;
    }

    draw(put) {
        // Use the fish's own smoothly advancing phase, not the page clock, so the
        // wiggle never jumps between frames.
        const ph = this.phase;
        const pts = this.spinePoints(BODY_R.length);
        const sp = BODY_R.map((r, i) => {
            const h = pts[i];
            const w = Math.sin(ph * 4 - i * 0.8) * 0.12 * i * this.size;
            return { x: h.x - Math.sin(h.a) * w, y: h.y + Math.cos(h.a) * w, a: h.a, r: Math.max(MIN_R, r * this.size) };
        });
        const last = sp[sp.length - 1];
        const sway = Math.sin(ph * 4 - sp.length * 0.8) * 0.45;
        for (let k = 0; k <= 9; k++) {
            const ang = last.a + sway * (k / 9);
            const dist = k * 0.7 * this.size;
            disc(last.x - Math.cos(ang) * dist, last.y - Math.sin(ang) * dist, Math.max(MIN_R, (1 + k * 0.2) * this.size), put, () => 'fin');
        }
        const s = sp[2];
        const flap = Math.sin(ph * 3) * 0.3;
        for (const side of [-1, 1]) {
            const ang = s.a + side * (1.9 + flap);
            for (let k = 1; k <= 4; k++)
                disc(
                    s.x + Math.cos(ang) * (s.r - 0.5 + k * 0.7),
                    s.y + Math.sin(ang) * (s.r - 0.5 + k * 0.7),
                    Math.max(MIN_R, (1.6 - k * 0.2) * this.size),
                    put,
                    () => 'fin'
                );
        }
        sp.forEach((p, i) => {
            const patch = Math.sin(i * 1.4 + this.pattern) + Math.sin(i * 0.5 + this.pattern * 2);
            const col = (dx, dy, r) => {
                if (patch > 1.1) return 'white';
                return (dx * 0.6 + dy * 0.8) / r > 0.55 ? 'dark' : 'body';
            };
            const q = sp[i + 1];
            const SUB = q ? 3 : 1; // in-between discs toward the next segment
            for (let u = 0; u < SUB; u++) {
                const k = u / SUB;
                const cx = q ? p.x + (q.x - p.x) * k : p.x;
                const cy = q ? p.y + (q.y - p.y) * k : p.y;
                const r = q ? p.r + (q.r - p.r) * k : p.r;
                disc(cx, cy, r, put, col);
            }
        });
        const h = sp[0];
        for (const side of [-1, 1]) {
            put(
                Math.round(h.x + Math.cos(h.a) * this.size + Math.cos(h.a + side * 1.57) * 1.3 * this.size),
                Math.round(h.y + Math.sin(h.a) * this.size + Math.sin(h.a + side * 1.57) * 1.3 * this.size),
                'eye'
            );
        }
    }
}

function makePads() {
    const pads = [];
    for (let tries = 0; pads.length < PAD_COUNT && tries < 500; tries++) {
        const r = 6 + Math.random() * 7;
        const x = r + 4 + Math.random() * (COLS - 2 * r - 8);
        const y = r + 4 + Math.random() * (ROWS - 2 * r - 8);
        if (pads.every((p) => Math.hypot(p.x - x, p.y - y) > p.r + r + 6))
            pads.push({
                x,
                y,
                r,
                rot: Math.random() * 6.28,
                spin: (Math.random() - 0.5) * 0.05,
                phase: Math.random() * 6.28,
                flower: Math.random() < 0.45,
            });
    }
    return pads;
}

function drawPad(p, t, put) {
    const cx = p.x + Math.sin(t * 0.15 + p.phase) * 2.5;
    const cy = p.y + Math.cos(t * 0.12 + p.phase) * 2;
    const rot = p.rot + t * p.spin + Math.sin(t * 0.3 + p.phase) * 0.08;
    const R = Math.ceil(p.r);
    for (let dy = -R; dy <= R; dy++)
        for (let dx = -R; dx <= R; dx++) {
            const d = Math.hypot(dx, dy);
            if (d > p.r) continue;
            let a = Math.atan2(dy, dx) - rot;
            a = Math.atan2(Math.sin(a), Math.cos(a));
            if (Math.abs(a) < 0.3 && d > 1) continue; // notch
            let c = 'pad';
            if (d > p.r - 1.2) c = 'padDark';
            else if (Math.abs(Math.sin(a * 4.5)) < 0.12 && d > 1.5) c = 'vein';
            else if ((dx * -0.6 + dy * -0.8) / p.r > 0.45) c = 'padLight';
            put(Math.round(cx + dx), Math.round(cy + dy), c);
        }
    if (!p.flower) return;
    const fx = cx - Math.cos(rot) * p.r * 0.25;
    const fy = cy - Math.sin(rot) * p.r * 0.25;
    const pr = Math.max(3, p.r * 0.38);
    for (let k = 0; k < 6; k++) {
        const pa = rot + (k * Math.PI) / 3 + t * 0.05;
        disc(fx + Math.cos(pa) * pr * 0.6, fy + Math.sin(pa) * pr * 0.6, pr * 0.5, put, (dx, dy, rr) =>
            dx * Math.cos(pa) + dy * Math.sin(pa) > rr * 0.4 ? 'petalDark' : 'petal'
        );
    }
    disc(fx, fy, 1, put, () => 'center');
}

const KoiPond = ({ className = '' }) => {
    const canvasRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');
        const img = ctx.createImageData(COLS, ROWS);
        const N = COLS * ROWS;
        const fishLayer = new Array(N);
        const fishShadow = new Uint8Array(N);
        const padLayer = new Array(N);
        const padShadow = new Uint8Array(N);
        const fish = Array.from({ length: FISH_COUNT }, (_, i) => new Koi(i));
        const pads = makePads();
        const inside = (x, y) => x >= 0 && x < COLS && y >= 0 && y < ROWS;

        const ripples = []; // { x, y, t0 }
        let now = 0;

        // Ripple rings brighten the water as they expand and fade.
        const rippleLight = (x, y) => {
            let k = 0;
            for (const r of ripples) {
                const age = now - r.t0;
                const rad = age * 28;
                const d = Math.abs(Math.hypot(x - r.x, y - r.y) - rad);
                if (d < 1.6) k = Math.max(k, (1 - d / 1.6) * (1 - age / RIPPLE_LIFE));
            }
            return k;
        };

        const render = (t, steps) => {
            now = t;
            while (ripples.length && t - ripples[0].t0 > RIPPLE_LIFE) ripples.shift();
            fishLayer.fill(undefined);
            fishShadow.fill(0);
            padLayer.fill(undefined);
            padShadow.fill(0);
            for (const f of fish) {
                for (let k = 0; k < steps; k++) f.step(t);
                f.draw((x, y, c) => {
                    if (!inside(x, y)) return;
                    fishLayer[y * COLS + x] = c;
                    if (c !== 'eye') fishShadow[Math.min(ROWS - 1, y + 3) * COLS + Math.min(COLS - 1, x + 3)] = 1;
                });
            }
            for (const p of pads)
                drawPad(p, t, (x, y, c) => {
                    if (!inside(x, y)) return;
                    padLayer[y * COLS + x] = c;
                    padShadow[Math.min(ROWS - 1, y + 3) * COLS + Math.min(COLS - 1, x + 2)] = 1;
                });
            const d = img.data;
            for (let y = 0; y < ROWS; y++)
                for (let x = 0; x < COLS; x++) {
                    const i = y * COLS + x;
                    let c;
                    let k = 1;
                    if (padLayer[i]) c = PAD_COL[padLayer[i]];
                    else if (fishLayer[i]) c = FISH_COL[fishLayer[i]];
                    else {
                        c = water(x, y, t);
                        if (fishShadow[i]) k = 0.72;
                        if (ripples.length) {
                            const L = rippleLight(x, y);
                            if (L > 0) c = c.map((v) => v + (255 - v) * L * 0.7);
                        }
                    }
                    if (!padLayer[i] && padShadow[i]) k *= 0.65;
                    d[i * 4] = c[0] * k;
                    d[i * 4 + 1] = c[1] * k;
                    d[i * 4 + 2] = c[2] * k;
                    d[i * 4 + 3] = 255;
                }
            ctx.putImageData(img, 0, 0);
        };

        // Respect reduced-motion: draw a single still frame.
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            render(0, 0);
            return undefined;
        }

        let raf = 0;
        let visible = true;
        // Fixed 60 steps/sec so fish swim at the same speed on 60Hz and 120Hz
        // displays (Chrome on ProMotion runs rAF at 120fps, Safari at 60).
        let last = 0;
        let acc = 0;
        const loop = (ms) => {
            const t = ms / 1000;
            acc += Math.min(0.1, last ? t - last : 0);
            last = t;
            let steps = 0;
            while (acc >= STEP) {
                acc -= STEP;
                steps++;
            }
            render(t, steps);
            raf = visible ? requestAnimationFrame(loop) : 0;
        };
        // Pause the animation while the banner is scrolled out of view.
        const io = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            if (visible && !raf) {
                last = 0;
                raf = requestAnimationFrame(loop);
            }
        });
        io.observe(canvas);

        // Tap / click: ripple at the point and nearby fish dart away.
        const onPointer = (e) => {
            const r = canvas.getBoundingClientRect();
            const px = ((e.clientX - r.left) / r.width) * COLS;
            const py = ((e.clientY - r.top) / r.height) * ROWS;
            ripples.push({ x: px, y: py, t0: now });
            if (ripples.length > 6) ripples.shift();
            for (const f of fish) f.scare(px, py);
        };
        canvas.addEventListener('pointerdown', onPointer);
        raf = requestAnimationFrame(loop);

        return () => {
            io.disconnect();
            canvas.removeEventListener('pointerdown', onPointer);
            cancelAnimationFrame(raf);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            width={COLS}
            height={ROWS}
            role="img"
            aria-label="Animated pixel-art koi pond with lily pads. Tap the water to make the fish scatter."
            className={`block aspect-[2/1] w-full cursor-pointer touch-manipulation ${className}`}
            style={{ imageRendering: 'pixelated' }}
        />
    );
};

export default KoiPond;
