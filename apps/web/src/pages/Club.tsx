import { useLayoutEffect } from "react";

const title = "STHLM Pickleball Club";
const description =
  "STHLM Pickleball Club i Stockholm. Red Doubles spelas nu. Red Singles startar nästa år. Tävlingar kommer.";

export function ClubPage() {
  useLayoutEffect(() => {
    document.documentElement.lang = "sv";
    document.title = title;
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "description");
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", description);
  }, []);

  return (
    <>
      <div className="backdrop" aria-hidden="true" />
      <main className="club-page">
        <header className="club-hero">
          <div className="club-cover">
            <span className="club-flag">Platshållare</span>
          </div>
          <div className="club-logo">
            <span aria-hidden="true">SP</span>
            <span className="club-logo-note">Platshållare</span>
          </div>
        </header>

        <h1>STHLM PICKLEBALL CLUB</h1>
        <p className="club-about">
          Vi spelar pickleball i Stockholm. På söndagar kör vi dubbel, nästa år startar singel, och tävlingar samlas
          här när klubben eller en samarbetspartner arrangerar dem.
        </p>
        <p className="club-note">Platshållare. Om-text, logotyp och omslag byts när klubben skickar egna.</p>

        <h2>Ligor</h2>
        <section className="club-leagues" aria-label="Ligor">
          <a className="club-card" href="/sthlm/">
            <span className="club-kicker">Pågår</span>
            <strong>STHLM Red Doubles</strong>
            <span>Den liga som spelas nu.</span>
          </a>
          <article className="club-card is-soon">
            <span className="club-kicker">Kommande</span>
            <strong>STHLM Red Singles</strong>
            <span>Startar nästa år.</span>
          </article>
          <article className="club-card is-soon">
            <span className="club-kicker">Kommande</span>
            <strong>STHLM Tournaments</strong>
            <span>Tävlingar som andra arrangerar.</span>
          </article>
        </section>
      </main>
    </>
  );
}
