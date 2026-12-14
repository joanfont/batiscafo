
import { Guess, generateSquareCharacter } from "../domain/guess";
import React, { useCallback, useEffect, useState } from "react";
import { SettingsData } from "../hooks/useSettings";
import { MyEmoji } from "./Emoji";

type AnimationState = "NOT_STARTED" | "ENDED";

interface GuessRowProps {
  guess?: Guess;
  settingsData: SettingsData;
  songInputRef?: React.RefObject<HTMLInputElement>;
}

export function GuessRow({ guess, settingsData, songInputRef }: GuessRowProps) {
  const squares = generateSquareCharacter(guess?.accuracy ?? 0)

  const [animationState, setAnimationState] =
    useState<AnimationState>("NOT_STARTED");

  useEffect(() => {
    setAnimationState("NOT_STARTED");

    if (guess == null) {
      return;
    }

    setAnimationState("ENDED")
  }, [guess]);

  const handleClickOnEmptyRow = useCallback(() => {
    if (songInputRef?.current != null) {
      songInputRef?.current.focus();
    }
  }, [songInputRef]);

  switch (animationState) {
    case "NOT_STARTED":
      return (
        <div
          onClick={handleClickOnEmptyRow}
          className={`col-span-7 h-8 bg-gray-200 dark:bg-slate-600 rounded`}
        />
      );
    case "ENDED":
      return (
        <>
          <div className="flex items-center justify-center border-2 h-8 col-span-6 animate-reveal rounded">
            <p className="text-ellipsis overflow-hidden whitespace-nowrap">
              {guess?.name.toUpperCase()}
            </p>
          </div>
          <div className="flex items-center justify-center border-2 h-8 col-span-1 animate-reveal animate-pop rounded">
            <MyEmoji text={squares} />
          </div>
        </>
      );
  }
}
