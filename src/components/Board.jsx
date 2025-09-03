import { useState } from 'react';
import Square from './Square';
import Turns from './Turns';
import { TURNS, WINNER_SCENARIOS } from '../helpers/constants';
import confetti from 'canvas-confetti';


export default function Board() {
    const initialBoard = () => {
        const localStorageBoard = localStorage.getItem('board');
        return localStorageBoard ? JSON.parse(localStorageBoard) : Array(9).fill(null);
    }
    const initialTurn = () => {
        const localStorageTurn = localStorage.getItem('turn');
        return localStorageTurn ? JSON.parse(localStorageTurn) : TURNS.X;
    }

    const initialWinner = () => {
        const localStorageWinner = localStorage.getItem('winner');
        return localStorageWinner ? JSON.parse(localStorageWinner) : null;
    }

    // const [currentTurn, setCurrentTurn] = useState(TURNS.X);
    const [currentTurn, setCurrentTurn] = useState(initialTurn);
    // const [board, setBoard] = useState(Array(9).fill(null));
    const [board, setBoard] = useState(initialBoard);
    const [winner, setWinner] = useState(initialWinner)

    const handleTurns = (index) => {
        const newBoard = [...board];

        if (newBoard[index] !== null || winner) return;

        // tablero lleno
        // const boardFull = newBoard.every((element) => element !== null)
        // if (boardFull) return;

        newBoard[index] = currentTurn;
        setBoard(newBoard);

        const newTurn = currentTurn === TURNS.X ? TURNS.O : TURNS.X
        setCurrentTurn(newTurn);

        localStorage.setItem('board', JSON.stringify(newBoard));
        localStorage.setItem('turn', JSON.stringify(newTurn));

        const result = checkWinner(newBoard);
        let newWinner = winner;
        if (result) { // if winner
            newWinner = `${result} wins!!!`
            confetti();
            setWinner(newWinner);
            localStorage.setItem('winner', JSON.stringify(newWinner));
            return;
        }

        const boardFull = newBoard.every((element) => element !== null)
        if (!result && boardFull) {
            newWinner = 'It\'s a draw!!!'
            setWinner(newWinner);
            localStorage.setItem('winner', JSON.stringify(newWinner));

            return;
        }

    }

    const checkWinner = (board) => {

        for (const combo of WINNER_SCENARIOS) {
            const [a, b, c] = combo;
            if (board[a] &&
                board[a] === board[b] &&
                board[b] === board[c]) {
                return board[a];
            }
        }
        return null;
    }

    const resetGame = () => {
        setCurrentTurn(TURNS.X);
        setBoard(Array(9).fill(null));
        setWinner(null);

        localStorage.removeItem('board');
        localStorage.removeItem('turn');
        localStorage.removeItem('winner');
    }

    return (
        <>
            <p className='result'>{winner}</p>
            <div className='board'>
                {
                    board.map((value, index) => (
                        < Square
                            key={index}
                            index={index}
                            value={value}
                            handleTurns={handleTurns}
                        />
                    ))
                }
            </div>
            <Turns
                currentTurn={currentTurn} />
            <p className='reset' onClick={resetGame}>Reset Game</p>
        </>

    )
}
