import { Guesses } from "../Guesses";
import { Panel } from "./Panel";
import React from "react";
import { Worldle } from "../Worldle";
import { SettingsData } from "../../hooks/useSettings";
import { MyEmoji } from "../Emoji";

interface InfosProps {
  isOpen: boolean;
  close: () => void;
  settingsData: SettingsData;
}

export function Infos({ isOpen, close, settingsData }: InfosProps) {
  return (
    <Panel title="Com jugar" isOpen={isOpen} close={close}>
      <div className="space-y-3 text-justify border-b-2 border-gray-200 pb-3 mb-3">
        <div>
          Endevina <Worldle /> en 4 intents.
        </div>
        <div>Cada intent ha de ser un una cançó vàlida d'Antònia Font...</div>
        <div>
          Després de cada intent, sabràs si has encertat la cançó{" "}
          o només l'àlbum o res.
        </div>
      </div>
      <div className="space-y-3 text-justify border-b-2 border-gray-200 pb-3 mb-3">
        <div className="font-bold">Exemples</div>
        <div>
          <Guesses
            rowCount={1}
            guesses={[
              {
                name: "Leyenda Negra",
                accuracy: 0
              },
            ]}
            settingsData={settingsData}
          />
          <div className="my-2">
            El teu intent{" "}
            <span className="uppercase font-bold">Leyenda Negra</span> és{" "}
            no és de l'àlbum de la cançó a endevinar.
          </div>
        </div>
        <div>
          <Guesses
            rowCount={1}
            guesses={[
              {
                name: "Viure sense tu",
                accuracy: 1
              },
            ]}
            settingsData={settingsData}
          />
          <div className="my-2">
            El teu segon intent{" "}
            <span className="uppercase font-bold">Viure Sense Tu</span> si és{" "}
            de l'àlbum de la cançó a endevinar.
          </div>
        </div>
        <div>
          <Guesses
            rowCount={1}
            guesses={[
              {
                name: "En s'estiu",
                accuracy: 2
              },
            ]}
            settingsData={settingsData}
          />
          <div className="my-2">
            El següent intent,{" "}
            <span className="uppercase font-bold">En s'estiu</span> és la cançó{" "}
            a esbrinar! Enhorabona!{" "}
            <MyEmoji text="🎉" options={{ className: "inline-block" }} />
          </div>
        </div>
      </div>
      <div className="space-y-3 text-justify border-b-2 border-gray-200 pb-3 mb-3 font-bold">
        Un nou <Worldle /> estarà disponible cada dia!
      </div>
      <div className="space-y-3 text-justify border-b-2 border-gray-200 pb-3 mb-3">
        <Worldle /> està <span className="font-bold">fortament</span> inspirat{" "}
        per
        <a
          className="underline"
          href="https://worldle.teuteuf.fr/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Worldle
        </a>{" "}
        fet per{" "}
        <a
          className="underline"
          href="https://twitter.com/teuteuf"
          target="_blank"
          rel="noopener noreferrer"
        >
          teuteuf (@teuteuf)
        </a>
        .
      </div>
      <div className="space-y-3 text-justify pb-3">
        <div>
          Fet per{" "}
          <a
            className="underline"
            href="https://twitter.com/joanfont"
            target="_blank"
            rel="noopener noreferrer"
          >
            @joanfont
          </a>
        </div>
      </div>
    </Panel>
  );
}
