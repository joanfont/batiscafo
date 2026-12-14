import { Song } from "./songs";

export interface Guess {
  name: string;
  accuracy: Accuracy;
}

export type Accuracy = 0 | 1 | 2;

export function getAccuracy(currentGuess: Song, songOfDay: Song): Accuracy {
  if (currentGuess.id === songOfDay.id) {
    return 2;
  } else if (currentGuess.album === songOfDay.album) {
    return 1;
  } else {
    return 0;
  }
}

export function generateSquareCharacter(accuracy: Accuracy): string {
  if (accuracy === 2) {
    return "🟩"
  } else if (accuracy === 1) {
    return "🟨"
  } else {
    return "🟥"
  }
}

export function loadAllGuesses(): Record<string, Guess[]> {
  const storedGuesses = localStorage.getItem("guesses");
  return storedGuesses != null ? JSON.parse(storedGuesses) : {};
}

export function saveGuesses(dayString: string, guesses: Guess[]): void {
  const allGuesses = loadAllGuesses();
  localStorage.setItem(
    "guesses",
    JSON.stringify({
      ...allGuesses,
      [dayString]: guesses,
    })
  );
}
