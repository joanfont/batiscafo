import i18n from "i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import { initReactI18next } from "react-i18next";

const resources = {
  ca: {
    translation: {
      placeholder: "Cançó...",
      guess: "Endevinar",
      share: "Compartir",
      showOnGoogleMaps: "👀 a Viasona",
      welldone: "Ben fet!",
      unknownTown: "Cançó desconeguda!",
      copy: "Resultat copiat!",
      settings: {
        theme: "Tema",
        title: "Paràmetres",
      },
      stats: {
        title: "Estadístiques",
        played: "Jugades",
        win: "Guanyades %",
        currentStreak: "Sèrie actual",
        maxStreak: "Sèrie màxima",
        guessDistribution: "Distribució d'encerts:",
      },
      install: {
        title: "Batiscafo",
        descritpionTitle: "Instal·lar aplicació:",
        // prettier-ignore
        description: "Afegeix Batiscafo a la teva pantalla d'inici per jugar-hi fàcilment!",
        instructionTitle: "Instruccions:",
        instructionActionOk: "D'acord",
        instructionActionCancel: "Cancelar",
        instructionActionInstall: "Instal·lar",
        instructionFirefoxAction1: "- obre les opcions del navegador ",
        instructionFirefoxAction2: "- afegir a la pantalla d'inici",
        instructionFirefoxNewAction1: "- obre les opcions del navegador ",
        instructionFirefoxNewAction2: '- sel·lecciona "Instal·lar" ',
        instructionIdeviceAction1: "- a Safari, clica el botó Compartir ",
        // prettier-ignore
        instructionIdeviceAction2: '- sel·lecciona "Afegir a la pantalla d\'inici"',
        instructionOperaAction1: "- clica el botó de menú ",
        instructionOperaAction2: "- afegeix a la pantalla principal",
        instructionNotSupported: "No està suportat per aquest navegador.",
      },
    },
  },
};

i18n
  .use(initReactI18next)
  .use(LanguageDetector)
  .init({
    resources,
    interpolation: {
      escapeValue: false,
    },
    fallbackLng: "ca",
  });

export default i18n;
