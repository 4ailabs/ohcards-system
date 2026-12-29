import React, { useLayoutEffect, useRef, useState } from 'react';
import type { CardKind } from '../types';
import { CardBack } from './Card';

// En pantalla ancha todo el mazo cabe en 3 hileras; en las demás, las que pida el ancho
const WIDE_SCREEN = '(min-width: 1000px) and (min-height: 600px)';
const WIDE_ROWS = 3;
const NARROW_STEP = 36;
const NARROW_CARD_WIDTH = 78;

/** Reparte las cartas en hileras parejas; offset es la distancia, en cartas, al centro de su hilera. */
const layOut = (total: number, rows: number) => {
    const places: { row: number; offset: number; side: number }[] = [];
    for (let row = 0; row < rows; row++) {
        const size = Math.floor(total / rows) + (row < total % rows ? 1 : 0);
        const middle = (size - 1) / 2;
        for (let i = 0; i < size; i++) {
            places.push({ row, offset: i - middle, side: middle ? (i - middle) / middle : 0 });
        }
    }
    return places;
};

interface CardPickerScreenProps {
    kind: CardKind;
    /** Cartas ya barajadas; la posición es el número que se ve en el reverso. */
    deck: string[];
    count: number;
    selected: string[];
    onChange: (selected: string[]) => void;
    onBack: () => void;
    onContinue: () => void;
}

const CardPickerScreen: React.FC<CardPickerScreenProps> = ({ kind, deck, count, selected, onChange, onBack, onContinue }) => {
    const [number, setNumber] = useState('');
    const [message, setMessage] = useState('');
    const areaRef = useRef<HTMLDivElement>(null);
    const [rows, setRows] = useState(WIDE_ROWS);

    useLayoutEffect(() => {
        const area = areaRef.current;
        if (!area) return;
        const measure = () => {
            const perRow = Math.max(1, Math.floor((area.clientWidth - NARROW_CARD_WIDTH) / NARROW_STEP) + 1);
            setRows(window.matchMedia(WIDE_SCREEN).matches ? WIDE_ROWS : Math.ceil(deck.length / perRow));
        };
        measure();
        const observer = new ResizeObserver(measure);
        observer.observe(area);
        return () => observer.disconnect();
    }, [deck.length]);

    const places = layOut(deck.length, rows);
    const isComplete = selected.length === count;
    const noun = kind === 'image' ? 'imagen' : 'palabra';

    const pick = (card: string) => {
        setMessage('');
        if (selected.includes(card)) {
            onChange(selected.filter(item => item !== card));
        } else if (count === 1) {
            onChange([card]);
        } else if (isComplete) {
            setMessage(`Ya seleccionaste ${count}. Toca una carta seleccionada para quitarla.`);
        } else {
            onChange([...selected, card]);
        }
    };

    const handleNumberSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        const card = deck[Number(number) - 1];
        if (!card) {
            setMessage(`Indica un número del 1 al ${deck.length}.`);
            return;
        }
        if (selected.includes(card)) {
            setMessage(`La ${number} ya está seleccionada.`);
        } else {
            pick(card);
        }
        setNumber('');
    };

    const numbers = selected.map(card => deck.indexOf(card) + 1);
    const summary = count === 1
        ? (numbers.length ? `Carta seleccionada: ${numbers[0]}` : '')
        : numbers
            .map((n, i) => `Par ${i + 1}: ${n}`)
            // Con muchos pares la lista no cabe en la barra: queda solo la última elegida
            .slice(count > 6 ? -1 : 0)
            .join(', ');

    return (
        <>
            <main className="picker">
                <h1>{count === 1 ? `Selecciona una carta de ${noun}` : `Selecciona ${count} cartas de ${noun}`}</h1>
                {count > 1 && <p className="soft">El orden de selección determina los pares.</p>}
                <div className="deck-area" ref={areaRef}>
                    <div className={`deck deck-${kind}`} style={{ '--rows': rows } as React.CSSProperties}>
                        {deck.map((card, i) => (
                            <button
                                key={card}
                                type="button"
                                className="deck-card"
                                style={{ '--row': places[i].row, '--offset': places[i].offset, '--side': places[i].side } as React.CSSProperties}
                                onClick={() => pick(card)}
                                aria-pressed={selected.includes(card)}
                                aria-label={`Carta ${i + 1}`}
                            >
                                <CardBack kind={kind} />
                                <span className="deck-number">{i + 1}</span>
                            </button>
                        ))}
                    </div>
                </div>
            </main>
            <footer className="actions actions-picker">
                <button type="button" className="btn" onClick={onBack}>Anterior</button>
                <form className="number-form" onSubmit={handleNumberSubmit}>
                    <label htmlFor="card-number">Número</label>
                    <input
                        id="card-number"
                        inputMode="numeric"
                        autoComplete="off"
                        value={number}
                        onChange={(e) => { setNumber(e.target.value.replace(/\D/g, '')); setMessage(''); }}
                    />
                    <button type="submit" className="btn">Seleccionar</button>
                </form>
                <p className="picker-message" aria-live="polite">{message || summary}</p>
                <button type="button" className="btn btn-primary" onClick={onContinue} disabled={!isComplete}>
                    {isComplete ? 'Continuar' : (count - selected.length === 1 ? 'Falta 1' : `Faltan ${count - selected.length}`)}
                </button>
            </footer>
        </>
    );
};

export default CardPickerScreen;
