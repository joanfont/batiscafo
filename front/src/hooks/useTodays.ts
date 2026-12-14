import { DateTime } from "luxon";
import { useCallback, useEffect, useState } from "react";
import { Song, getSongOfDay } from "../domain/songs";
import { Guess, loadAllGuesses, saveGuesses } from "../domain/guess";


export function getDayString(shiftDayCount?: number) {
  return DateTime.now()
    .plus({ days: shiftDayCount ?? 0 })
    .toFormat("yyyy-MM-dd");
}

export function useTodays(dayString: string): [
  {
    song?: Song;
    guesses: Guess[];
  },
  (guess: Guess) => void,
] {
  const [todays, setTodays] = useState<{
    song?: Song;
    guesses: Guess[];
  }>({ guesses: [] });

  const addGuess = useCallback(
    (newGuess: Guess) => {
      if (todays == null) {
        return;
      }

      const newGuesses = [...todays.guesses, newGuess];

      setTodays((prev) => ({ song: prev.song, guesses: newGuesses }));
      saveGuesses(dayString, newGuesses);
    },
    [dayString, todays]
  );

  useEffect(() => {
    const guesses = loadAllGuesses()[dayString] ?? [];

    const song = getSongOfDay(dayString)
    setTodays({ song, guesses });
  
  }, [dayString]);

  return [todays, addGuess];
}