import React, {
  ReactText,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { toast } from "react-toastify";
import { SongInput } from "./SongInput";
import { Share } from "./Share";
import { Guesses } from "./Guesses";
import { useTranslation } from "react-i18next";
import { SettingsData } from "../hooks/useSettings";
import { getDayString, useTodays } from "../hooks/useTodays";
import { MyEmoji } from "./Emoji";
import { sanitizeSongName, songs } from "../domain/songs"
import { getAccuracy } from "../domain/guess";

const MAX_TRY_COUNT = 4;

interface GameProps {
  settingsData: SettingsData;
  updateSettings: (newSettings: Partial<SettingsData>) => void;
}

export function Game({ settingsData, updateSettings }: GameProps) {
  const { t, i18n } = useTranslation();
  const dayString = useMemo(
    () => getDayString(settingsData.shiftDayCount),
    [settingsData.shiftDayCount]
  );

  const songInputRef = useRef<HTMLInputElement>(null);

  const [todays, addGuess] = useTodays(dayString);
  const { song, guesses } = todays;

  const [currentGuess, setCurrentGuess] = useState("");

  const gameEnded =
    guesses.length === MAX_TRY_COUNT ||
    guesses[guesses.length - 1]?.accuracy === 2;

  const handleSubmit = useCallback(
    (e: React.FormEvent<HTMLFormElement>) => {
      if (song == null) {
        return;
      }

      e.preventDefault();

      const guessedSong = songs.find(
        (song) =>
          sanitizeSongName(song.title) === sanitizeSongName(currentGuess)
      );

      if (guessedSong == null) {
        toast.error(t("unknownTown"));
        return;
      }

      const newGuess = {
        name: currentGuess,
        accuracy: getAccuracy(guessedSong, song),
      };

      addGuess(newGuess);
      setCurrentGuess("");

      if (newGuess.accuracy === 2) {
        toast.success(t("welldone"), { delay: 2000 });
      }
    },
    [addGuess, song, currentGuess, t]
  );

  useEffect(() => {
    let toastId: ReactText;
    const { song, guesses } = todays;
    if (
      song &&
      guesses.length === MAX_TRY_COUNT &&
      guesses[guesses.length - 1].accuracy !== 2
    ) {
      toastId = toast.info(song.title.toUpperCase(), {
        autoClose: false,
        delay: 2000,
      });
    }

    return () => {
      if (toastId != null) {
        toast.dismiss(toastId);
      }
    };
  }, [todays, i18n.resolvedLanguage]);

  return (
    <div className="flex-grow flex flex-col mx-2">
      <div className="flex my-1">
        <div className="uppercase rounded p-10 mt-5 mb-5 italic lletra w-full">
          { song?.excerpt }
        </div>
      </div>
      <Guesses
        rowCount={MAX_TRY_COUNT}
        guesses={guesses}
        settingsData={settingsData}
        songInputRef={songInputRef}
      />
      <div className="my-2">
        {gameEnded && song ? (
          <>
            <Share
              guesses={guesses}
              dayString={dayString}
            />
            <a
              className="underline w-full text-center block mt-4"
              href={song.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MyEmoji
                text={t("showOnGoogleMaps")}
                options={{ className: "inline-block" }}
              />
            </a>
          </>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="flex flex-col">
              <SongInput
                inputRef={songInputRef}
                currentGuess={currentGuess}
                setCurrentGuess={setCurrentGuess}
              />
              <button
                className="rounded font-bold p-1 flex items-center justify-center border-2 uppercase my-0.5 hover:bg-gray-50 active:bg-gray-100 dark:hover:bg-slate-800 dark:active:bg-slate-700"
                type="submit"
              >
                <MyEmoji
                  text="🎵"
                  options={{ className: "inline-block" }}
                  className="flex items-center justify-center"
                />{" "}
                <span className="ml-1">{t("guess")}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
