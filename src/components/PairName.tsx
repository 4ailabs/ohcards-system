import React, { useState } from 'react';

interface PairNameProps {
    index: number;
    /** Vacío mientras no se le ponga nombre; entonces se muestra "Par 1". */
    name: string;
    onRename: (index: number, name: string) => void;
}

/** Nombre del par, que se escribe y se cambia ahí mismo. */
const PairName: React.FC<PairNameProps> = ({ index, name, onRename }) => {
    const [draft, setDraft] = useState<string | null>(null);

    if (draft !== null) {
        const save = () => {
            onRename(index, draft.trim());
            setDraft(null);
        };
        return (
            <input
                className="pair-name-input"
                value={draft}
                maxLength={40}
                autoFocus
                autoComplete="off"
                aria-label={`Nombre del par ${index + 1}`}
                onChange={(e) => setDraft(e.target.value)}
                onFocus={(e) => e.target.select()}
                onBlur={save}
                onKeyDown={(e) => {
                    if (e.nativeEvent.isComposing) return;
                    if (e.key === 'Enter') save();
                    if (e.key === 'Escape') setDraft(null);
                }}
            />
        );
    }

    return (
        <span className="pair-label">
            <span className="pair-name" title={name || undefined}>{name || `Par ${index + 1}`}</span>
            <button
                type="button"
                className="btn-quiet"
                onClick={() => setDraft(name)}
                aria-label={name ? `Cambiar el nombre ${name}` : `Nombrar el par ${index + 1}`}
            >
                {name ? 'Cambiar' : 'Nombrar'}
            </button>
        </span>
    );
};

export default PairName;
