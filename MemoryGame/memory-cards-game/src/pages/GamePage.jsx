import React, { useEffect, useState } from 'react';
import Board from '../components/Board/Board';
import Modal from '../components/UI/Modal/Modal';
import { useMemoryGame } from '../hooks/useMemoryGame';

const GamePage = ({ settings, onGameEnd }) => {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const { cards, moves, startGame, handleCardClick } = useMemoryGame(settings.pairsCount, () => setIsModalOpen(true));

    useEffect(() => {
        startGame();
    }, []);

    return (
        <div>
            <h2>Знайдіть пари!</h2>
            <p>Ходів зроблено: {moves}</p>
            <Board cards={cards} onCardClick={handleCardClick} />

            <Modal isOpen={isModalOpen}>
                <h2>Перемога!</h2>
                <p>Ви знайшли всі пари за {moves} ходів.</p>
                <button onClick={onGameEnd}>Таблиця результатів</button>
                <button onClick={() => window.location.reload()}>Зіграти цей рівень знову</button>
            </Modal>
        </div>
    );
};

export default GamePage;