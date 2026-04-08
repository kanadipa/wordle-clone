import { useEffect, useState } from 'react';
import type { LetterStatus } from '../types/game';
import { checkLetter, getCharClass } from '../utils/game';
import {
  STATUS_COLOR,
  WORD,
  WORD_MAX_LENGTH,
  WORD_URL,
} from '../constants/game';

export default function Game() {
  const [word, setWord] = useState('');
  const [guessCount, setGuessCount] = useState(0);
  const [isLimitReached, setIsLimitReached] = useState(false);
  const [letterStatus, setLetterStatus] = useState<LetterStatus[][]>([]);
  const [wordArr, setWordArr] = useState<string[]>([]);
  const [targetWord, setTargetWord] = useState('');

  const [gameWon, setGameWon] = useState(false);

  const isLengthMet = word.length === WORD_MAX_LENGTH;
  const isDisabled = gameWon || isLimitReached;
  const isButtonDisabled = isDisabled || !isLengthMet;

  const target = targetWord || WORD;

  useEffect(() => {
    const fetchWord = async () => {
      const fetchedWord = await fetch(WORD_URL).then((res) => res.text());
      setTargetWord(fetchedWord);
    };
    if (targetWord === '') fetchWord();
  }, []);

  useEffect(() => {
    if (guessCount === WORD_MAX_LENGTH) {
      setIsLimitReached(true);
    }
  }, [guessCount]);

  const handleGuess = () => {
    setGuessCount(guessCount + 1);
    setWordArr([...wordArr, word]);
    const status = checkLetter(word, target);
    setLetterStatus([...letterStatus, status]);
    if (word === target) setGameWon(true);
  };

  const clearInput = () => {
    setWord('');
  };

  const resetGame = () => {
    setWord('');
    setGuessCount(0);
    setIsLimitReached(false);
    setLetterStatus([]);
    setWordArr([]);
    setTargetWord('');
    setGameWon(false);
  };

  return (
    <div>
      <h1>My WORDL Game </h1>
      <input
        pattern="[a-zA-Z]*"
        inputMode="text"
        disabled={isDisabled}
        className="word-input"
        value={word}
        required
        maxLength={WORD_MAX_LENGTH}
        onClick={() => clearInput()}
        onKeyDown={(e) => {
          if (/[^a-zA-Z]/.test(e.key)) e.preventDefault();
        }}
        onChange={(e) => setWord(e.target.value.toLowerCase())}
      ></input>
      <div className="word-container">
        {[...Array(WORD_MAX_LENGTH)].map((_: unknown, i: number) => {
          return (
            <div
              key={i}
              className={`letter-cell ${getCharClass(
                letterStatus[letterStatus.length - 1]?.[i]
              )}`}
            >
              {word[i]}
            </div>
          );
        })}
      </div>
      {wordArr.map((guessedWord, i) => (
        <div key={`word-${i}`} style={{ gap: '2px' }}>
          {guessedWord.split('').map((char, j) => (
            <span
              key={j}
              style={{ color: STATUS_COLOR[letterStatus[i]?.[j]] ?? 'inherit' }}
            >
              {char}
            </span>
          ))}
        </div>
      ))}
      {!gameWon && !isLimitReached && (
        <button
          onClick={handleGuess}
          disabled={isButtonDisabled}
          className="guess-button"
        >
          Guess
        </button>
      )}
      {(gameWon || isLimitReached) && (
        <button className="guess-button" onClick={resetGame}>
          Reset
        </button>
      )}
      {isLimitReached && !gameWon && (
        <div className="game-message game-message--lost">You've lost!</div>
      )}
      {gameWon && (
        <div className="game-message game-message--win">You've won!</div>
      )}
      <div className="legend">
        <span>
          <span style={{ color: 'green' }}>■</span> Correct
        </span>
        <span>
          <span style={{ color: 'yellow' }}>■</span> Wrong position
        </span>
        <span>
          <span style={{ color: 'red' }}>■</span> Not in word
        </span>
      </div>
    </div>
  );
}
