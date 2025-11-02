import { useState } from 'react';
import StartPage from './pages/StartPage';
import GamePage from './pages/GamePage';
import ResultsPage from './pages/ResultsPage';
import { useGameSettings } from './hooks/useGameSettings';
import './styles/main.css';

function App() {
    const [page, setPage] = useState('start');
    const [settings, setSettings] = useGameSettings();

    const handleGameStart = (newSettings) => {
        setSettings(newSettings);
        setPage('game');
    };

    return (
        <div className="app-container">
            {page === 'start' && <StartPage onGameStart={handleGameStart} defaultSettings={settings} />}
            {page === 'game' && <GamePage settings={settings} onGameEnd={() => setPage('results')} />}
            {page === 'results' && <ResultsPage onRestart={() => setPage('start')} />}
        </div>
    );
}

export default App;