import React, { useState } from 'react';
import type { Activity, SessionMode } from '../types';
import CardFan from './CardFan';

interface StartScreenProps {
    situation: string;
    mode: SessionMode;
    onSituationChange: (value: string) => void;
    onModeChange: (mode: SessionMode) => void;
    onStart: (activity: Activity, pairCount: number) => void;
    onLogout: () => void;
}

const PAIR_OPTIONS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

interface ChoiceProps<T> {
    legend: string;
    name: string;
    options: { value: T; label: string; hint?: string }[];
    value: T;
    onChange: (value: T) => void;
}

function Choice<T extends string | number>({ legend, name, options, value, onChange }: ChoiceProps<T>) {
    return (
        <fieldset className="choice">
            <legend>{legend}</legend>
            <div className={`choice-options ${options.length > 6 ? 'choice-many' : ''}`}>
                {options.map(option => (
                    <label key={option.value} className="choice-option">
                        <input
                            type="radio"
                            name={name}
                            checked={value === option.value}
                            onChange={() => onChange(option.value)}
                        />
                        <span className="choice-label">
                            {option.label}
                            {option.hint && <small>{option.hint}</small>}
                        </span>
                    </label>
                ))}
            </div>
        </fieldset>
    );
}

const StartScreen: React.FC<StartScreenProps> = ({ situation, mode, onSituationChange, onModeChange, onStart, onLogout }) => {
    const [activity, setActivity] = useState<Activity>('process');
    const [pairCount, setPairCount] = useState(1);

    return (
        <main className="start">
            <header className="cover-header">
                <p className="brand">Sistema OH+</p>
                <button type="button" className="btn-quiet" onClick={onLogout}>Cerrar sesión</button>
            </header>
            <form className="start-form" onSubmit={(e) => { e.preventDefault(); onStart(activity, pairCount); }}>
                <div className="start-cards"><CardFan /></div>
                <div className="start-situation">
                    <h1><label htmlFor="situation">¿Qué situación quieres explorar?</label></h1>
                    <textarea id="situation" value={situation} onChange={(e) => onSituationChange(e.target.value)} />
                </div>
                <div className="start-options">
                    <Choice<SessionMode>
                        legend="¿Para quién es esta sesión?"
                        name="mode"
                        value={mode}
                        onChange={onModeChange}
                        options={[
                            { value: 'shared', label: 'Con alguien', hint: 'Compartes la pantalla' },
                            { value: 'solo', label: 'Para mí', hint: 'Escribes tus respuestas' }
                        ]}
                    />
                    <Choice<Activity>
                        legend="¿Qué quieres hacer?"
                        name="activity"
                        value={activity}
                        onChange={setActivity}
                        options={[
                            { value: 'process', label: 'Proceso completo', hint: 'Cinco pasos por par' },
                            { value: 'canvas', label: 'Solo lienzo', hint: 'Cartas sin preguntas' }
                        ]}
                    />
                    <Choice<number>
                        legend="¿Cuántos pares de cartas?"
                        name="pairs"
                        value={pairCount}
                        onChange={setPairCount}
                        options={PAIR_OPTIONS.map(count => ({ value: count, label: String(count) }))}
                    />
                    <button type="submit" className="btn btn-primary btn-large">Barajar y elegir cartas</button>
                </div>
            </form>
            <footer className="credits">
                <p>Este es un simulador para la reflexión personal. No reemplaza la consulta con un profesional cualificado.</p>
                <p className="author">Creado por Dr. Miguel Ojeda Rios</p>
            </footer>
        </main>
    );
};

export default StartScreen;
