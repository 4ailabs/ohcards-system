import React from 'react';
import type { ProcessPath } from '../types';
import { CardBack } from './Card';

interface PathScreenProps {
    onChoosePath: (path: ProcessPath) => void;
    onBack?: () => void;
}

const PathScreen: React.FC<PathScreenProps> = ({ onChoosePath, onBack }) => (
    <>
        <main className="path">
            <h1>Selecciona el punto de partida</h1>
            <div className="path-options">
                <button type="button" className="path-option" onClick={() => onChoosePath('image')}>
                    <CardBack kind="image" />
                    <span className="path-name">Iniciar con la imagen</span>
                    <span className="soft">Descripción de la imagen, historia y definición de la palabra</span>
                </button>
                <button type="button" className="path-option" onClick={() => onChoosePath('word')}>
                    <CardBack kind="word" />
                    <span className="path-name">Iniciar con la palabra</span>
                    <span className="soft">Definición de la palabra, descripción de la imagen e historia</span>
                </button>
            </div>
        </main>
        {onBack && (
            <footer className="actions">
                <button type="button" className="btn" onClick={onBack}>Anterior</button>
            </footer>
        )}
    </>
);

export default PathScreen;
