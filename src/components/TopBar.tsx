import React, { useEffect, useState } from 'react';

interface TopBarProps {
    situation: string;
    situationHidden: boolean;
    /** La pantalla ya la muestra completa; aquí queda solo el botón. */
    situationShownBelow: boolean;
    onToggleSituation: () => void;
    status: string;
    onReset: () => void;
}

const TopBar: React.FC<TopBarProps> = ({ situation, situationHidden, situationShownBelow, onToggleSituation, status, onReset }) => {
    const [isFullscreen, setIsFullscreen] = useState(Boolean(document.fullscreenElement));

    useEffect(() => {
        const update = () => setIsFullscreen(Boolean(document.fullscreenElement));
        document.addEventListener('fullscreenchange', update);
        return () => document.removeEventListener('fullscreenchange', update);
    }, []);

    const toggleFullscreen = () => {
        const change = document.fullscreenElement
            ? document.exitFullscreen()
            : document.documentElement.requestFullscreen();
        change.catch(error => console.error('No se pudo cambiar a pantalla completa:', error));
    };

    return (
        <header className="topbar">
            <div className="topbar-situation">
                {situation.trim() && (
                    <>
                        {!situationHidden && !situationShownBelow && <p><span className="soft">Situación:</span> {situation}</p>}
                        <button type="button" className="btn-quiet" onClick={onToggleSituation}>
                            {situationHidden ? 'Mostrar situación' : situationShownBelow ? 'Ocultar situación' : 'Ocultar'}
                        </button>
                    </>
                )}
            </div>
            <p className="topbar-status">{status}</p>
            <div className="topbar-tools">
                {document.fullscreenEnabled && (
                    <button type="button" className="btn-quiet hide-small" onClick={toggleFullscreen}>
                        {isFullscreen ? 'Salir de pantalla completa' : 'Pantalla completa'}
                    </button>
                )}
                <button type="button" className="btn-quiet" onClick={onReset}>Empezar de nuevo</button>
            </div>
        </header>
    );
};

export default TopBar;
