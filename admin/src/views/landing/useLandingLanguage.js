import { useEffect, useState } from "react";
import { CONTENT } from "./content";

const KEY = "wheellol-lang";

/* ?lang=am in the address wins (for links shared on social media), then the
   visitor's last choice, then the browser language. */
const initialLanguage = () => {
  const fromUrl = new URLSearchParams(window.location.search).get("lang");
  if (CONTENT[fromUrl]) return fromUrl;
  try {
    const saved = localStorage.getItem(KEY);
    if (CONTENT[saved]) return saved;
  } catch {
    // storage blocked: fall through to the browser language
  }
  return (navigator.language || "").toLowerCase().startsWith("am") ? "am" : "en";
};

export const useLandingLanguage = () => {
  const [lang, setLang] = useState(initialLanguage);

  useEffect(() => {
    document.documentElement.lang = lang;
    // the rest of the site (sign-in, dashboard) is in English
    return () => {
      document.documentElement.lang = "en";
    };
  }, [lang]);

  const chooseLanguage = (next) => {
    setLang(next);
    try {
      localStorage.setItem(KEY, next);
    } catch {
      // not remembered, but the page still switches
    }
    // a leftover ?lang= would override the choice on reload
    const url = new URL(window.location.href);
    if (url.searchParams.has("lang")) {
      url.searchParams.set("lang", next);
      window.history.replaceState(window.history.state, "", url);
    }
  };

  return { lang, chooseLanguage, t: CONTENT[lang] };
};
