import React, { useCallback, useState } from 'react';
import { IMAGE_CARD_URLS, PROCESS_STEPS, WORD_CARD_DATA } from './constants';
import type { Activity, AllInputs, CardKind, GamePhase, PairNames, ProcessPath, SessionMode } from './types';
import useLocalStorage from './hooks/useLocalStorage';
import { shuffle } from './shuffle';
import CanvasScreen from './components/CanvasScreen';
import CardPickerScreen from './components/CardPickerScreen';
import ConfirmDialog from './components/ConfirmDialog';
import LoginScreen from './components/LoginScreen';
import PairSelectionScreen from './components/PairSelectionScreen';
import PathScreen from './components/PathScreen';
import ProcessScreen from './components/ProcessScreen';
import StartScreen from './components/StartScreen';
import SummaryScreen from './components/SummaryScreen';
import TopBar from './components/TopBar';

const App: React.FC = () => {
    const [isAuthenticated, setIsAuthenticated] = useState(() => localStorage.getItem('ohcards-authenticated') === 'true');
    const [isConfirmingReset, setIsConfirmingReset] = useState(false);

    // La sesión se guarda solo en este navegador
    const [gamePhase, setGamePhase] = useLocalStorage<GamePhase>('ohcards-gamePhase', 'start');
    const [mode, setMode] = useLocalStorage<SessionMode>('ohcards-mode', 'shared');
    const [activity, setActivity] = useLocalStorage<Activity>('ohcards-activity', 'process');
    const [situation, setSituation] = useLocalStorage<string>('ohcards-situation', '');
    const [situationHidden, setSituationHidden] = useLocalStorage<boolean>('ohcards-situationHidden', false);
    const [imageDeck, setImageDeck] = useLocalStorage<string[]>('ohcards-imageDeck', []);
    const [wordDeck, setWordDeck] = useLocalStorage<string[]>('ohcards-wordDeck', []);
    const [numberOfPairs, setNumberOfPairs] = useLocalStorage<number>('ohcards-numberOfPairs', 1);
    const [chosenImages, setChosenImages] = useLocalStorage<string[]>('ohcards-chosenImages', []);
    const [chosenWords, setChosenWords] = useLocalStorage<string[]>('ohcards-chosenWords', []);
    const [flippedCards, setFlippedCards] = useLocalStorage<string[]>('ohcards-flippedCards', []);
    const [joinedPairs, setJoinedPairs] = useLocalStorage<number[]>('ohcards-joinedPairs', []);
    const [pairNames, setPairNames] = useLocalStorage<PairNames>('ohcards-pairNames', {});
    const [currentPairIndex, setCurrentPairIndex] = useLocalStorage<number>('ohcards-currentPairIndex', 0);
    const [path, setPath] = useLocalStorage<ProcessPath | null>('ohcards-path', null);
    const [currentStepIndex, setCurrentStepIndex] = useLocalStorage<number>('ohcards-currentStepIndex', 0);
    const [completedPairs, setCompletedPairs] = useLocalStorage<number[]>('ohcards-completedPairs', []);
    const [inputs, setInputs] = useLocalStorage<AllInputs>('ohcards-inputs', {});

    const steps = path ? PROCESS_STEPS[path] : [];
    const stepKey = steps[currentStepIndex] ?? null;
    const isLastStep = currentStepIndex === steps.length - 1;

    const clearCards = () => {
        setChosenImages([]);
        setChosenWords([]);
        setFlippedCards([]);
        setJoinedPairs([]);
        setPairNames({});
        setCurrentPairIndex(0);
        setPath(null);
        setCurrentStepIndex(0);
        setCompletedPairs([]);
        setInputs({});
    };

    const handleReset = () => {
        clearCards();
        setSituation('');
        setSituationHidden(false);
        setIsConfirmingReset(false);
        setGamePhase('start');
    };

    const handleStart = (nextActivity: Activity, pairCount: number) => {
        clearCards();
        setImageDeck(shuffle(IMAGE_CARD_URLS));
        setWordDeck(shuffle(WORD_CARD_DATA));
        setActivity(nextActivity);
        setNumberOfPairs(pairCount);
        setGamePhase('selecting_image');
    };

    const openPair = (pairIndex: number) => {
        setCurrentPairIndex(pairIndex);
        setPath(null);
        setCurrentStepIndex(0);
        setGamePhase('choosing_path');
    };

    // Con un solo par no hay nada que elegir
    const startProcess = () => {
        if (numberOfPairs === 1) openPair(0);
        else setGamePhase('choosing_pair');
    };

    const handlePathSelect = (chosenPath: ProcessPath) => {
        setPath(chosenPath);
        setCurrentStepIndex(0);
        setGamePhase('processing');
    };

    const handleNext = useCallback(() => {
        if (!isLastStep) {
            setCurrentStepIndex(currentStepIndex + 1);
            return;
        }
        const completed = [...new Set([...completedPairs, currentPairIndex])];
        setCompletedPairs(completed);
        setGamePhase(completed.length === numberOfPairs ? 'summary' : 'choosing_pair');
    }, [isLastStep, currentStepIndex, completedPairs, currentPairIndex, numberOfPairs]);

    const handleBack = useCallback(() => {
        if (currentStepIndex > 0) setCurrentStepIndex(currentStepIndex - 1);
        else setGamePhase('choosing_path');
    }, [currentStepIndex]);

    const handleAnswerChange = (value: string) => {
        if (!stepKey) return;
        setInputs(prev => ({ ...prev, [currentPairIndex]: { ...prev[currentPairIndex], [stepKey]: value } }));
    };

    const handleFlip = (cardId: string) => {
        setFlippedCards(prev => prev.includes(cardId) ? prev.filter(id => id !== cardId) : [...prev, cardId]);
    };

    const handleRenamePair = (pairIndex: number, name: string) => {
        setPairNames(prev => ({ ...prev, [pairIndex]: name }));
    };

    const handleToggleJoin = (pairIndex: number) => {
        setJoinedPairs(prev => prev.includes(pairIndex) ? prev.filter(i => i !== pairIndex) : [...prev, pairIndex]);
    };

    // Comparte las cartas volteadas con el lienzo: lo que ya se vio ahí no vuelve a taparse
    const handleReveal = useCallback((kind: CardKind) => {
        const id = `${kind}-${currentPairIndex}`;
        setFlippedCards(prev => prev.includes(id) ? prev : [...prev, id]);
    }, [currentPairIndex]);

    const handleLogout = () => {
        localStorage.removeItem('ohcards-authenticated');
        setIsAuthenticated(false);
    };

    if (!isAuthenticated) {
        return <LoginScreen onLogin={() => setIsAuthenticated(true)} />;
    }

    const getStatus = () => {
        const pair = pairNames[currentPairIndex] || (numberOfPairs > 1 ? `Par ${currentPairIndex + 1} de ${numberOfPairs}` : '');
        switch (gamePhase) {
            case 'selecting_image':
                return `Imágenes: ${chosenImages.length} de ${numberOfPairs}`;
            case 'selecting_word':
                return `Palabras: ${chosenWords.length} de ${numberOfPairs}`;
            case 'choosing_pair':
                return `${completedPairs.length} de ${numberOfPairs} pares terminados`;
            case 'choosing_path':
                return pair;
            case 'processing':
                return `${pair ? `${pair}, paso` : 'Paso'} ${currentStepIndex + 1} de ${steps.length}`;
            default:
                return '';
        }
    };

    const renderPhase = () => {
        switch (gamePhase) {
            case 'selecting_image':
                if (imageDeck.length === 0) break;
                return (
                    <CardPickerScreen
                        key="image"
                        kind="image"
                        deck={imageDeck}
                        count={numberOfPairs}
                        selected={chosenImages}
                        onChange={setChosenImages}
                        onBack={() => setGamePhase('start')}
                        onContinue={() => setGamePhase('selecting_word')}
                    />
                );
            case 'selecting_word':
                if (wordDeck.length === 0) break;
                return (
                    <CardPickerScreen
                        key="word"
                        kind="word"
                        deck={wordDeck}
                        count={numberOfPairs}
                        selected={chosenWords}
                        onChange={setChosenWords}
                        onBack={() => setGamePhase('selecting_image')}
                        onContinue={() => activity === 'canvas' ? setGamePhase('canvas') : startProcess()}
                    />
                );
            case 'canvas':
                return (
                    <CanvasScreen
                        images={chosenImages}
                        words={chosenWords}
                        flipped={flippedCards}
                        onFlip={handleFlip}
                        joined={joinedPairs}
                        names={pairNames}
                        onRename={handleRenamePair}
                        onToggleJoin={handleToggleJoin}
                        onStartProcess={startProcess}
                    />
                );
            case 'choosing_pair':
                return (
                    <PairSelectionScreen
                        images={chosenImages}
                        words={chosenWords}
                        completedPairs={completedPairs}
                        names={pairNames}
                        onRename={handleRenamePair}
                        onSelectPair={openPair}
                    />
                );
            case 'choosing_path':
                return (
                    <PathScreen
                        onChoosePath={handlePathSelect}
                        onBack={numberOfPairs > 1 ? () => setGamePhase('choosing_pair') : undefined}
                    />
                );
            case 'processing':
                if (!stepKey) break;
                return (
                    <ProcessScreen
                        stepKey={stepKey}
                        image={chosenImages[currentPairIndex]}
                        word={chosenWords[currentPairIndex]}
                        situation={situationHidden ? '' : situation}
                        answer={inputs[currentPairIndex]?.[stepKey] ?? ''}
                        mode={mode}
                        isLastStep={isLastStep}
                        keysEnabled={!isConfirmingReset}
                        isRevealed={(kind) => flippedCards.includes(`${kind}-${currentPairIndex}`)}
                        onReveal={handleReveal}
                        onAnswerChange={handleAnswerChange}
                        onNext={handleNext}
                        onBack={handleBack}
                    />
                );
            case 'summary':
                return (
                    <SummaryScreen
                        situation={situationHidden ? '' : situation}
                        images={chosenImages}
                        words={chosenWords}
                        inputs={inputs}
                        names={pairNames}
                        onBack={() => setGamePhase('processing')}
                    />
                );
        }
        return null;
    };

    const phaseContent = renderPhase();

    // También cubre sesiones guardadas por versiones anteriores de la app
    if (!phaseContent) {
        return (
            <StartScreen
                situation={situation}
                mode={mode}
                onSituationChange={setSituation}
                onModeChange={setMode}
                onStart={handleStart}
                onLogout={handleLogout}
            />
        );
    }

    return (
        <div className="table">
            <TopBar
                situation={situation}
                situationHidden={situationHidden}
                situationShownBelow={gamePhase === 'summary' || (gamePhase === 'processing' && stepKey === 'self_connection')}
                onToggleSituation={() => setSituationHidden(prev => !prev)}
                status={getStatus()}
                onReset={() => setIsConfirmingReset(true)}
            />
            {phaseContent}
            <ConfirmDialog
                open={isConfirmingReset}
                onCancel={() => setIsConfirmingReset(false)}
                onConfirm={handleReset}
            />
        </div>
    );
};

export default App;
