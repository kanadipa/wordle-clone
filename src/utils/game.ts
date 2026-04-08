import type { LetterStatus } from '../types/game';

export const checkLetter = (word: string, target: string) => {
  const statusArr: LetterStatus[] = [];
  for (let i = 0; i < word.length; i++) {
    if (word[i] === target[i]) {
      statusArr.push('y');
    } else if (word[i] !== target[i] && !target.includes(word[i])) {
      statusArr.push('n');
    } else if (target.includes(word[i]) && word[i] !== target[i]) {
      console.log(target.includes(word[i]), 'o');
      statusArr.push('o');
    }
  }
  return statusArr;
};

export const getCharClass = (status: string) => {
  if (status === 'y') return 'letter-cell--correct';
  if (status === 'n') return 'letter-cell--absent';
  if (status === 'o') return 'letter-cell--present';
  return 'letter-cell--default';
};


