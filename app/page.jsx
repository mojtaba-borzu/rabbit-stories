"use client";

import { useEffect, useState } from "react";
import content from "./content.json";

const languages = { en: "EN", ar: "العربية", fa: "فارسی" };

export default function Journal() {
  const [language, setLanguage] = useState("fa");
  const issue = content[language];
  useEffect(() => {
    try {
      const saved = localStorage.getItem("language");
      if (Object.hasOwn(languages, saved)) setLanguage(saved);
    } catch {}
  }, []);
  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dir = language === "en" ? "ltr" : "rtl";
    document.title = issue.title;
  }, [language, issue.title]);

  function selectLanguage(code) {
    setLanguage(code);
    try { localStorage.setItem("language", code); } catch {}
  }

  const date = new Intl.DateTimeFormat(language, { dateStyle: "long", timeZone: "UTC" })
    .format(new Date("2026-12-01T12:00:00Z"));
  return <>
    <header><b>{issue.title}</b><nav dir="ltr">
      {Object.entries(languages).map(([code, label]) =>
        <button key={code} lang={code} aria-pressed={code === language}
          onClick={() => selectLanguage(code)}>{label}</button>)}
    </nav></header>
    <main>
      <div className="mast">
        <div className="rule">✳ {issue.subtitle}</div>
        <h1>{issue.title}</h1>
        <div className="bar"><time dateTime="2026-12-01">{date}</time><a href="#team">{issue.team}</a></div>
      </div>
      <section className="lead">
        <figure><img src="/harvest.png" width="1536" height="1024" alt={issue.caption}/><figcaption>{issue.caption}</figcaption></figure>
        <div className="story"><small>{issue.edition}</small><h2>{issue.headline}</h2><p>{issue.intro}</p>
          <details><summary>{issue.read}</summary><p>{issue.first}</p><p>{issue.last}</p></details>
        </div>
      </section>
      <section id="team"><h2>{issue.team}</h2><div id="cards">
        {issue.crew.map(member => <article key={member.name}>
          <small>{member.breed}</small><h3>{member.name}</h3><strong>{member.role}</strong><p>{member.trait}</p>
        </article>)}
      </div></section>
    </main><footer>{issue.subtitle}</footer>
  </>;
}
