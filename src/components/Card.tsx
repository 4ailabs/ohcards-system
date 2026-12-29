import React, { useState } from 'react';
import type { CardKind } from '../types';
import { CARD_BACKS } from '../cardBacks';

export const CardBack: React.FC<{ kind: CardKind }> = ({ kind }) => (
    <div className={`card card-${kind}`} aria-hidden="true"><img src={CARD_BACKS[kind]} alt="" /></div>
);

const CardImage: React.FC<{ src: string; canRetry?: boolean }> = ({ src, canRetry = true }) => {
    const [failed, setFailed] = useState(false);
    if (failed) {
        return (
            <div className="card-error">
                <p>No se pudo cargar la imagen. Revisa tu conexión.</p>
                {canRetry && <button type="button" className="link-ink" onClick={() => setFailed(false)}>Reintentar</button>}
            </div>
        );
    }
    return <img src={src} alt="Carta de imagen elegida" onError={() => setFailed(true)} />;
};

/** canRetry={false} cuando la carta ya está dentro de un botón. */
export const ImageCard: React.FC<{ src: string; canRetry?: boolean }> = ({ src, canRetry }) => (
    <div className="card card-image"><CardImage key={src} src={src} canRetry={canRetry} /></div>
);

/** La palabra rodea el marco; en la combinación, la carta de imagen se pone encima, como en el juego físico. */
export const WordCard: React.FC<{ word: string; image?: string; canRetry?: boolean }> = ({ word, image, canRetry }) => (
    <div className="card card-word">
        <span className="word word-top">{word}</span>
        <span className="word word-right" aria-hidden="true">{word}</span>
        <span className="word word-bottom" aria-hidden="true">{word}</span>
        <span className="word word-left" aria-hidden="true">{word}</span>
        <div className="word-frame" />
        {image && <div className="laid-card"><CardImage key={image} src={image} canRetry={canRetry} /></div>}
    </div>
);
