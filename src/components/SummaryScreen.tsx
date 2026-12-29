import React from 'react';
import { PROCESS_STEPS, STEP_DETAILS } from '../constants';
import type { AllInputs, PairNames } from '../types';
import { WordCard } from './Card';

interface SummaryScreenProps {
    situation: string;
    images: string[];
    words: string[];
    inputs: AllInputs;
    names: PairNames;
    onBack: () => void;
}

const SummaryScreen: React.FC<SummaryScreenProps> = ({ situation, images, words, inputs, names, onBack }) => {
    const today = new Date().toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric' });

    const handlePrint = () => {
        const title = document.title;
        document.title = `Cartas OH, ${today}`;
        window.addEventListener('afterprint', () => { document.title = title; }, { once: true });
        window.print();
    };

    return (
        <>
            <main className="summary">
                <h1>Resumen de la sesión</h1>
                <p className="soft">{today}</p>
                {situation.trim() && (
                    <section className="summary-situation">
                        <h2>Situación</h2>
                        <p>{situation}</p>
                    </section>
                )}
                {images.map((image, i) => {
                    const answers = PROCESS_STEPS.image
                        .map(key => ({ key, text: (inputs[i]?.[key] ?? '').trim() }))
                        .filter(answer => answer.text);
                    const pairName = names[i] || (images.length > 1 ? `Par ${i + 1}` : '');
                    return (
                        <section key={image} className="summary-pair">
                            <div className="summary-card">
                                <WordCard word={words[i]} image={image} />
                            </div>
                            <div className="summary-answers">
                                <h2>{pairName ? `${pairName}: ${words[i]}` : words[i]}</h2>
                                {answers.length === 0 && <p className="soft">Sin respuestas registradas en este par.</p>}
                                {answers.map(({ key, text }) => (
                                    <div key={key} className="summary-answer">
                                        <h3>{STEP_DETAILS[key].name}</h3>
                                        <p>{text}</p>
                                    </div>
                                ))}
                            </div>
                        </section>
                    );
                })}
                <p className="summary-note">Herramienta de apoyo para la reflexión personal. No sustituye la consulta con un profesional calificado.</p>
            </main>
            <footer className="actions">
                <button type="button" className="btn" onClick={onBack}>Anterior</button>
                <button type="button" className="btn btn-primary" onClick={handlePrint}>Guardar PDF</button>
            </footer>
        </>
    );
};

export default SummaryScreen;
