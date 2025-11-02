import { useState, useEffect } from 'react';
import { generateShuffledCards } from '../utils/cardUtils';

export const useMemoryGame = (pairsCount, onGameWon) => {
    const [cards, setCards] = useState([]);
    const [flippedCards, setFlippedCards] = useState([]);
    const [moves, setMoves] = useState(0);
    const [isChecking, setIsChecking] = useState(false);

    // Функція для початку нової гри
    const startGame = () => {
        // ✅ Тепер pairsCount правильно передається сюди
        setCards(generateShuffledCards(pairsCount));
        setFlippedCards([]);
        setMoves(0);
        setIsChecking(false);
    };

    const handleCardClick = (cardIndex) => {
        if (isChecking || cards[cardIndex].isFlipped || cards[cardIndex].isMatched) {
            return;
        }

        const newCards = [...cards];
        newCards[cardIndex].isFlipped = true;
        setCards(newCards);
        setFlippedCards([...flippedCards, cardIndex]);
    };

    useEffect(() => {
        if (flippedCards.length === 2) {
            setIsChecking(true);
            setMoves(moves + 1);

            const [firstIndex, secondIndex] = flippedCards;
            const firstCard = cards[firstIndex];
            const secondCard = cards[secondIndex];

            setTimeout(() => {
                if (firstCard.face === secondCard.face) {
                    setCards(prevCards => prevCards.map(card =>
                        card.face === firstCard.face ? { ...card, isMatched: true } : card
                    ));
                } else {
                    setCards(prevCards => prevCards.map((card, index) =>
                        index === firstIndex || index === secondIndex ? { ...card, isFlipped: false } : card
                    ));
                }
                setFlippedCards([]);
                setIsChecking(false);
            }, 1000);
        }
    }, [flippedCards, cards]);

    useEffect(() => {
        if (cards.length > 0 && cards.every(card => card.isMatched)) {
            onGameWon();
        }
    }, [cards, onGameWon]);

    return { cards, moves, startGame, handleCardClick };
};