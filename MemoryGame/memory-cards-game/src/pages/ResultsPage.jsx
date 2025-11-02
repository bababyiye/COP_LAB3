import React from 'react';

const ResultsPage = ({ onRestart }) => {
    return (
        <div>
            <h1>Гра завершена!</h1>
            <p>Вітаємо з перемогою!</p>
            <button onClick={onRestart}>Грати знову</button>
        </div>
    );
};

export default ResultsPage;