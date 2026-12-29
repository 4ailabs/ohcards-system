import React, { useEffect, useState } from 'react';
import { STEP_DETAILS } from '../constants';
import type { CardKind, SessionMode, StepKey } from '../types';
import { CardBack, ImageCard, WordCard } from './Card';

interface ProcessScreenProps {
    stepKey: StepKey;
    image: string;
    word: string;
    /** Vacía cuando no hay situación o se ocultó. */
    situation: string;
    answer: string;
    mode: SessionMode;
    isLastStep: boolean;
    keysEnabled: boolean;
    isRevealed: (kind: CardKind) => boolean;
    onReveal: (kind: CardKind) => void;
    onAnswerChange: (value: string) => void;
    onNext: () => void;
    onBack: () => void;
}

const ProcessScreen: React.FC<ProcessScreenProps> = ({
    stepKey, image, word, situation, answer, mode, isLastStep, keysEnabled, isRevealed, onReveal, onAnswerChange, onNext, onBack
}) => {
    const [isWriting, setIsWriting] = useState(mode === 'solo');
    const step = STEP_DETAILS[stepKey];

    // Los dos últimos pasos muestran juntas las cartas que ya se voltearon
    const cardKind: CardKind | null =
        stepKey === 'define_word' ? 'word' : stepKey === 'describe_image' || stepKey === 'create_story' ? 'image' : null;
    const isCovered = cardKind !== null && !isRevealed(cardKind);

    // Se carga antes de voltearla para que no aparezca en blanco
    useEffect(() => {
        new Image().src = image;
    }, [image]);

    const advance = () => {
        if (isCovered) onReveal(cardKind);
        else onNext();
    };

    useEffect(() => {
        if (!keysEnabled) return;
        const handleKey = (e: KeyboardEvent) => {
            const target = e.target as HTMLElement;
            if (e.repeat || e.altKey || e.ctrlKey || e.metaKey || target.closest('textarea, input')) return;
            // La flecha derecha no cierra el último paso: eso se decide con el botón.
            if (e.key === 'ArrowRight' && !isLastStep) advance();
            if (e.key === 'ArrowLeft') onBack();
        };
        window.addEventListener('keydown', handleKey);
        return () => window.removeEventListener('keydown', handleKey);
    }, [keysEnabled, isLastStep, isCovered, cardKind, onReveal, onNext, onBack]);

    const renderCard = () => {
        if (!cardKind) return <WordCard word={word} image={image} />;
        return (
            <div key={cardKind} className={`reveal ${isCovered ? '' : 'is-flipped'}`}>
                <div className="flip-inner">
                    <button
                        type="button"
                        className="flip-side"
                        onClick={() => onReveal(cardKind)}
                        disabled={!isCovered}
                        aria-label={`Voltear la carta de ${cardKind === 'image' ? 'imagen' : 'palabra'}`}
                    >
                        <CardBack kind={cardKind} />
                    </button>
                    <div className="flip-side flip-front">
                        {!isCovered && (cardKind === 'image' ? <ImageCard src={image} /> : <WordCard word={word} />)}
                    </div>
                </div>
            </div>
        );
    };

    return (
        <>
            <main className={`process ${isWriting ? 'is-writing' : ''}`}>
                <div className="process-card">{renderCard()}</div>
                <div className="process-guide">
                    <div aria-live="polite">
                        {isCovered ? (
                            <h1 className="question">Voltea la carta para continuar</h1>
                        ) : (
                            <>
                                <h1 className="step-name">{step.name}</h1>
                                <p className="question">{step.prompt}</p>
                            </>
                        )}
                    </div>
                    {stepKey === 'self_connection' && situation.trim() && (
                        <p className="recall"><span className="soft">Situación planteada:</span> {situation}</p>
                    )}
                    {isWriting && !isCovered && (
                        <textarea
                            key={stepKey}
                            value={answer}
                            onChange={(e) => onAnswerChange(e.target.value)}
                            placeholder={step.placeholder}
                            aria-label={`Respuesta: ${step.name}`}
                        />
                    )}
                </div>
            </main>
            <footer className="actions">
                <button type="button" className="btn" onClick={onBack}>Anterior</button>
                {!isCovered && (
                    <button type="button" className="btn" onClick={() => setIsWriting(!isWriting)} aria-expanded={isWriting}>
                        {isWriting ? 'Ocultar respuesta' : answer.trim() ? 'Ver respuesta' : 'Registrar respuesta'}
                    </button>
                )}
                <button type="button" className="btn btn-primary" onClick={advance}>
                    {isCovered ? 'Voltear carta' : isLastStep ? 'Concluir par' : 'Siguiente'}
                </button>
            </footer>
        </>
    );
};

export default ProcessScreen;
