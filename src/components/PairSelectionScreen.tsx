import React from 'react';
import type { PairNames } from '../types';
import { CardBack, WordCard } from './Card';
import PairName from './PairName';

interface PairSelectionScreenProps {
    images: string[];
    words: string[];
    completedPairs: number[];
    names: PairNames;
    onRename: (pairIndex: number, name: string) => void;
    onSelectPair: (pairIndex: number) => void;
}

const PairSelectionScreen: React.FC<PairSelectionScreenProps> = ({ images, words, completedPairs, names, onRename, onSelectPair }) => (
    <main className="pairs">
        <h1>¿Con qué par quieres trabajar?</h1>
        <div className={`pairs-grid ${images.length > 6 ? 'pairs-dense' : ''}`}>
            {images.map((image, i) => {
                const isDone = completedPairs.includes(i);
                const status = isDone ? 'Terminado, puedes volver a abrirlo' : 'Sin empezar';
                return (
                    <div key={image} className="pair">
                        <PairName index={i} name={names[i] ?? ''} onRename={onRename} />
                        <button
                            type="button"
                            className="pair-open"
                            onClick={() => onSelectPair(i)}
                            aria-label={`Trabajar ${names[i] || `par ${i + 1}`}. ${status}`}
                        >
                            <span className={`pair-cards ${isDone ? 'pair-joined' : ''}`}>
                                {isDone ? <WordCard word={words[i]} image={image} canRetry={false} /> : (
                                    <>
                                        <CardBack kind="image" />
                                        <CardBack kind="word" />
                                    </>
                                )}
                            </span>
                            <span className="soft">{status}</span>
                        </button>
                    </div>
                );
            })}
        </div>
    </main>
);

export default PairSelectionScreen;
