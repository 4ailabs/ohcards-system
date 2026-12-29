import type { CardKind } from './types';

type Point = [number, number];

// Como en el juego físico: verde para las imágenes, ocre para las palabras.
const INK: Record<CardKind, string> = { image: '#64802c', word: '#b9822f' };

// Recorridos del pincel en una celda de -1 a 1; la curva pasa por todos los puntos.
const STROKES: Point[][] = [
    [[-0.8, -0.7], [0.1, -0.9], [0.7, -0.5], [0.1, 0.1], [0.5, 0.9]],
    [[-0.7, 0.8], [-0.4, -0.7], [0.0, 0.2], [0.4, -0.8], [0.7, 0.7]],
    [[-0.9, -0.2], [-0.2, -0.5], [0.4, 0.0], [0.9, -0.3]],
    [[-0.2, -0.9], [-0.4, 0.1], [-0.1, 0.8], [0.6, 0.6]],
    [[0.6, -0.8], [-0.4, -0.6], [-0.7, 0.2], [0.1, 0.7], [0.7, 0.1]],
    [[-0.8, 0.5], [0.0, 0.2], [0.8, 0.6]],
    [[0.0, -1.0], [0.1, 0.0], [-0.1, 1.1]],
    [[-0.7, -0.6], [0.7, -0.7], [-0.4, 0.4], [0.8, 0.7]],
    [[-0.6, -0.8], [-0.5, 0.3], [0.2, 0.5], [0.5, -0.6], [0.7, 0.9]],
    [[-0.9, 0.1], [-0.1, -0.8], [0.3, -0.1], [-0.2, 0.3], [0.2, 0.9]],
    [[-0.3, -0.5], [0.3, -0.2], [0.0, 0.5]],
    [[-0.9, -0.9], [-0.1, -0.1], [0.9, -0.6], [0.4, 0.8]]
];

const NIB_ANGLE = -0.7;
const STEPS = 7;

const curvePoint = (a: number, b: number, c: number, d: number, t: number) =>
    0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t);

/** Contorno de una pincelada que engorda o adelgaza según hacia dónde va, como una pluma ancha. */
const brush = (points: Point[], thickness: number): string => {
    const at = (i: number) => points[Math.max(0, Math.min(points.length - 1, i))];
    const spine: Point[] = [];
    for (let i = 0; i < points.length - 1; i++) {
        for (let step = 0; step < STEPS; step++) {
            const t = step / STEPS;
            spine.push([0, 1].map(k => curvePoint(at(i - 1)[k], at(i)[k], at(i + 1)[k], at(i + 2)[k], t)) as Point);
        }
    }
    spine.push(at(points.length - 1));

    const left: string[] = [];
    const right: string[] = [];
    spine.forEach(([x, y], i) => {
        const [x0, y0] = spine[Math.max(0, i - 1)];
        const [x1, y1] = spine[Math.min(spine.length - 1, i + 1)];
        const direction = Math.atan2(y1 - y0, x1 - x0);
        const taper = Math.min(1, 0.35 + (4 * Math.min(i, spine.length - 1 - i)) / spine.length);
        const half = (thickness / 2) * taper * (0.12 + 0.88 * Math.abs(Math.sin(direction - NIB_ANGLE)));
        const dx = -Math.sin(direction) * half;
        const dy = Math.cos(direction) * half;
        left.push(`${(x + dx).toFixed(1)} ${(y + dy).toFixed(1)}`);
        right.unshift(`${(x - dx).toFixed(1)} ${(y - dy).toFixed(1)}`);
    });
    return `M${left.concat(right).join('L')}Z`;
};

/** Dibujo siempre igual dentro de cada mazo: ninguna carta se distingue por el reverso. */
const drawBack = (ink: string, seed: number, height: number): string => {
    let state = seed;
    const random = () => {
        state = (state * 16807) % 2147483647;
        return state / 2147483647;
    };
    const place = (x: number, y: number, size: number): Point[] => {
        const stroke = STROKES[Math.floor(random() * STROKES.length)];
        const turn = (random() - 0.5) * 1.6;
        const flip = random() < 0.5 ? -1 : 1;
        return stroke.map(([px, py]) => [
            x + size * flip * (px * Math.cos(turn) - py * Math.sin(turn)),
            y + size * (px * Math.sin(turn) + py * Math.cos(turn))
        ]);
    };

    let washes = '';
    for (let i = 0; i < 80; i++) {
        const path = brush(place(random() * 500, random() * height, 40 + random() * 40), 26 + random() * 34);
        washes += `<path d="${path}" opacity="${(0.1 + random() * 0.22).toFixed(2)}"/>`;
    }
    let strokes = '';
    for (let row = 0; row < 12; row++) {
        for (let column = 0; column < 9; column++) {
            const x = 28 + column * 55 + (random() - 0.5) * 26;
            const y = 32 + row * 58 + (random() - 0.5) * 26;
            const isBehindLetters = ((x - 250) / 92) ** 2 + ((y - height / 2) / 72) ** 2 < 1;
            if (!isBehindLetters) strokes += brush(place(x, y, 34 + random() * 20), 10 + random() * 9);
        }
    }

    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 500 ${height}">
<clipPath id="p"><rect x="27" y="27" width="446" height="${height - 54}" rx="12"/></clipPath>
<g fill="${ink}"><g clip-path="url(#p)">${washes}<path d="${strokes}"/></g>
<ellipse cx="250" cy="${height / 2}" rx="64" ry="44" fill="#fff" fill-opacity=".72" stroke="${ink}" stroke-width="6"/>
<text x="250" y="${height / 2 + 19}" text-anchor="middle" font-family="Georgia,serif" font-weight="700" font-size="54">OH</text></g></svg>`;
    return `data:image/svg+xml,${encodeURIComponent(svg)}`;
};

export const CARD_BACKS: Record<CardKind, string> = {
    image: drawBack(INK.image, 1976, 700),
    word: drawBack(INK.word, 4021, 647)
};
