import { DateTime, Interval } from "luxon";
import { useMemo } from "react";
import CopyToClipboard from "react-copy-to-clipboard";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";
import { generateSquareCharacter, Guess } from "../domain/guess";
import React from "react";

const START_DATE = DateTime.fromISO("2022-10-29");

interface ShareProps {
  guesses: Guess[];
  dayString: string;
}

export function Share({
  guesses,
  dayString,
}: ShareProps) {
  const { t } = useTranslation();

  const shareText = useMemo(() => {
    const win = guesses[guesses.length - 1]?.accuracy === 2;
    const guessCount = win ? guesses.length : "X";
    const dayCount = Math.floor(
      Interval.fromDateTimes(START_DATE, DateTime.fromISO(dayString)).length(
        "day"
      )
    );
 
    const title = `#Batiscafo #${dayCount} ${guessCount}/4`;

    const guessString = guesses
      .map((guess) => {
        return generateSquareCharacter(guess.accuracy)
      })
      .join(" ");

    return [title, guessString, "", "https://batiscafo.joanfont.cat"].join("\n");
  }, [dayString, guesses]);

  return (
    <CopyToClipboard
      text={shareText}
      onCopy={() => toast(t("copy"))}
      options={{
        format: "text/plain",
      }}
    >
      <button className="rounded font-bold border-2 p-1 uppercase bg-green-600 hover:bg-green-500 active:bg-green-700 text-white w-full">
        {t("share")}
      </button>
    </CopyToClipboard>
  );
}
