import React from 'react';
import type { PairNames } from '../types';
import { CardBack, ImageCard, WordCard } from './Card';
import PairName from './PairName';

interface CanvasScreenProps {
    images: string[];
    words: string[];
    flipped: string[];
    onFlip: (cardId: string) => void;
    /** Pares con la imagen puesta encima de la palabra. */
    joined: number[];
    onToggleJoin: (pairIndex: number) => void;
    names: PairNames;
    onRename: (pairIndex: number, name: string) => void;
    onStartProcess: () => void;
}

const CanvasScreen: React.FC<CanvasScreenProps> = ({ images, words, flipped, onFlip, joined, onToggleJoin, names, onRename, onStartProcess }) => {
    const renderCard = (kind: 'image' | 'word', index: number) => {
        const id = `${kind}-${index}`;
        const isFlipped = flipped.includes(id);
        const isJoined = joined.includes(index);
        const name = kind === 'image' ? 'imagen' : 'palabra';
        return (
            <button
                type="button"
                className={`flip flip-${kind} ${isFlipped ? 'is-flipped' : ''}`}
                onClick={() => isJoined ? onToggleJoin(index) : onFlip(id)}
                aria-label={isJoined ? `Separar las cartas del par ${index + 1}` : `${isFlipped ? 'Tapar' : 'Destapar'} la carta de ${name} del par ${index + 1}`}
            >
                <span className="flip-inner">
                    <span className="flip-side"><CardBack kind={kind} /></span>
                    <span className="flip-side flip-front">
                        {isFlipped && (kind === 'image' ? <ImageCard src={images[index]} canRetry={false} /> : <WordCard word={words[index]} />)}
                    </span>
                </span>
            </button>
        );
    };

    return (
        <>
            <main className="canvas">
                <h1>Toca una carta para voltearla</h1>
                <div className={`canvas-grid canvas-${images.length} ${images.length > 6 ? 'canvas-dense' : ''}`}>
                    {images.map((image, i) => (
                        <div key={image} className="canvas-pair">
                            <div className={`canvas-cards ${joined.includes(i) ? 'is-joined' : ''}`}>
                                {renderCard('image', i)}
                                {renderCard('word', i)}
                            </div>
                            <div className="canvas-label">
                                <PairName index={i} name={names[i] ?? ''} onRename={onRename} />
                                {flipped.includes(`image-${i}`) && flipped.includes(`word-${i}`) && (
                                    <button type="button" className="btn-quiet" onClick={() => onToggleJoin(i)}>
                                        {joined.includes(i) ? 'Separar' : 'Encimar'}
                                    </button>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            </main>
            <footer className="actions actions-end">
                <button type="button" className="btn btn-primary" onClick={onStartProcess}>Trabajar estas cartas con preguntas</button>
            </footer>
        </>
    );
};

export default CanvasScreen;
