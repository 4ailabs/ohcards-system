import React from 'react';
import type { CardKind } from '../types';
import { CardBack } from './Card';

const FAN: { kind: CardKind; angle: number }[] = [
    { kind: 'word', angle: -21 },
    { kind: 'image', angle: -14 },
    { kind: 'word', angle: -7 },
    { kind: 'image', angle: 0 },
    { kind: 'word', angle: 7 },
    { kind: 'image', angle: 14 },
    { kind: 'word', angle: 21 }
];

/** Mazo abierto en abanico, boca abajo: no muestra imágenes antes de elegir. */
const CardFan: React.FC = () => (
    <div className="fan" aria-hidden="true">
        {FAN.map(({ kind, angle }) => (
            <div key={angle} className={`fan-card fan-${kind}`} style={{ '--angle': `${angle}deg` } as React.CSSProperties}>
                <CardBack kind={kind} />
            </div>
        ))}
    </div>
);

export default CardFan;
