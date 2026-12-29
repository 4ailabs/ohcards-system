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
            <h1>¿Cómo quieres empezar?</h1>
            <div className="path-options">
                <button type="button" className="path-option" onClick={() => onChoosePath('image')}>
                    <CardBack kind="image" />
                    <span className="path-name">Con la imagen</span>
                    <span className="soft">Describes la imagen, cuentas una historia y después defines la palabra</span>
                </button>
                <button type="button" className="path-option" onClick={() => onChoosePath('word')}>
                    <CardBack kind="word" />
                    <span className="path-name">Con la palabra</span>
                    <span className="soft">Defines la palabra, describes la imagen y después cuentas una historia</span>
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
