import { useEffect, useRef, useState, type CSSProperties } from "react";

/* ───────────── palette (same as the dress code card) ───────────── */
const palette = [
  { key: "bordeaux", hex: "#5c0e1b", en: "Bordeaux", fr: "Bordeaux" },
  { key: "rose", hex: "#b4706d", en: "Dusty rose", fr: "Vieux rose" },
  { key: "beige", hex: "#d2b59d", en: "Beige", fr: "Beige" },
  { key: "cream", hex: "#f1e3d3", en: "Cream", fr: "Crème" },
  { key: "champagne", hex: "#dcc29c", en: "Champagne", fr: "Champagne" },
  { key: "sage", hex: "#6e7556", en: "Sage green", fr: "Vert sauge" },
  { key: "mauve", hex: "#8c6168", en: "Mauve", fr: "Mauve" },
] as const;

/* ────────────────────────────── data ────────────────────────────── */
const weddingDate = new Date("2027-06-19T17:00:00");

const getTimeLeft = () => {
  const d = weddingDate.getTime() - Date.now();
  if (d <= 0) return { days: 0, hours: 0, minutes: 0 };
  return {
    days: Math.floor(d / 86400000),
    hours: Math.floor((d / 3600000) % 24),
    minutes: Math.floor((d / 60000) % 60),
  };
};

type SectionKey =
  | "countdown"
  | "details"
  | "program"
  | "dress"
  | "gift"
  | "upload";
const sectionOrder: SectionKey[] = [
  "countdown",
  "details",
  "program",
  "dress",
  "gift",
  "upload",
];

type Language = "en" | "fr";

const translations = {
  en: {
    heroSubtitle: "We are getting married",
    heroDate: "JUNE 19, 2027, 5:00 PM",
    openLabel: "Tap the heart to open",
    countdownHeading: "Countdown",
    countdownLabels: ["days", "hours", "minutes"],
    detailsHeading: "Details",
    locationLabel: "Location",
    dateLabel: "Date",
    locationTitle: "Starlight Glasshouse",
    locationSubtitle: "Evermere Bay",
    dateText: ["June 19, 2027", "From 5:00 PM to 8:00 PM"],
    mapsButtonLabel: "Google Maps",
    programHeading: "Program",
    programItems: [
      { time: "17:00", title: "Welcome to the Starlight Garden" },
      { time: "17:30", title: "Vows Beneath the Moonlit Arch" },
      { time: "18:30", title: "Dinner, Dancing & Enchanted Desserts" },
      { time: "19:45", title: "A Lantern Send-Off for the Newlyweds" },
    ],
    dressKicker: "Wedding",
    dressHeading: "Dress Code",
    dressFor: "Ladies",
    dressTagline: "Same colors, different styles, one beautiful day",
    giftText:
      "Your presence on our special day is the greatest gift we could ask for.",
    uploadHeading: "Share your memories",
    uploadDescription:
      "As we celebrate our special day, we'd love to see it through your eyes. Share your favorite photos and cherished memories from the preparations, ceremony, and celebration with us.",
    photosButtonLabel: "Upload photos here",
    videosButtonLabel: "Upload videos here",
    footerText: "© 2027 Luna & Orion • All rights reserved",
    muteLabel: "Mute music",
    unmuteLabel: "Unmute music",
    startMusicLabel: "Tap to start music",
    languageLabel: "Language",
  },
  fr: {
    heroSubtitle: "Nous nous marions",
    heroDate: "16 DÉCEMBRE 2026, 18:00",
    openLabel: "Touchez le cœur pour ouvrir",
    countdownHeading: "Compte à rebours",
    countdownLabels: ["jours", "heures", "minutes"],
    detailsHeading: "Détails",
    locationLabel: "Lieu",
    dateLabel: "Date",
    locationTitle: "Serre de Starlight",
    locationSubtitle: "Baie d'Evermere",
    dateText: ["19 juin 2027", "De 17:00 à 20:00"],
    mapsButtonLabel: "Google Maps",
    programHeading: "Déroulé de la soirée",
    programItems: [
      { time: "17:00", title: "Bienvenue dans le jardin étoilé" },
      { time: "17:30", title: "Échange des vœux sous l'arche lunaire" },
      { time: "18:30", title: "Dîner, danse et douceurs enchantées" },
      {
        time: "19:45",
        title: "Départ aux lanternes pour les jeunes mariés",
      },
    ],
    dressKicker: "Code vestimentaire",
    dressHeading: "Dress Code",
    dressFor: "Mesdames",
    dressTagline: "Mêmes couleurs, styles différents, un seul beau jour",
    giftText:
      "Votre présence à nos côtés en ce jour si spécial est le plus beau cadeau que nous puissions recevoir.",
    uploadHeading: "Partagez vos souvenirs",
    uploadDescription:
      "En ce jour si spécial, nous serions heureux de le découvrir à travers vos yeux. Partagez avec nous vos plus belles photos et vos précieux souvenirs des préparatifs, de la cérémonie et de la célébration.",
    photosButtonLabel: "Ajouter les photos ici",
    videosButtonLabel: "Ajouter les vidéos ici",
    footerText: "© 2027 Luna & Orion • Tous droits réservés",
    muteLabel: "Couper le son",
    unmuteLabel: "Réactiver le son",
    startMusicLabel: "Touchez pour la musique",
    languageLabel: "Langue",
  },
} as const;

const mapsUrl =
  "https://www.google.com/maps/search/?api=1&query=Starlight+Glasshouse+Evermere+Bay";

/* ─────────────────────── the cute envelope ─────────────────────── */

type EnvelopeProps = {
  subtitle: string;
  groom: string;
  bride: string;
  date: string;
  openLabel: string;
  onOpen?: () => void;
};

const Envelope = ({
  subtitle,
  groom,
  bride,
  date,
  openLabel,
  onOpen,
}: EnvelopeProps) => {
  const [stage, setStage] = useState(0);
  const timers = useRef<number[]>([]);
  useEffect(() => () => timers.current.forEach(window.clearTimeout), []);

  const open = () => {
    if (stage > 0) return;
    setStage(1);
    onOpen?.();
    timers.current = [
      window.setTimeout(() => setStage(2), 1000),
      window.setTimeout(() => setStage(3), 2700),
      window.setTimeout(() => setStage(4), 5300),
    ];
  };

  const sink = stage >= 3 ? "is-sunk" : "";
  const inText = stage >= 3 ? "is-in" : "";
  const cardClass = stage >= 3 ? "card-front" : stage === 2 ? "card-peek" : "";
  const heartPath =
    "M12 21C5 15.5 2.5 12 2.5 8.6 2.5 6 4.5 4.2 6.8 4.2c1.9 0 3.7 1.1 5.2 3.2 1.5-2.1 3.3-3.2 5.2-3.2 2.3 0 4.3 1.8 4.3 4.4C21.5 12 19 15.5 12 21Z";

  const hearts = [
    { x: "-90px", r: "-18deg", d: "0s", s: 1 },
    { x: "-40px", r: "10deg", d: "0.08s", s: 0.7 },
    { x: "10px", r: "-6deg", d: "0.16s", s: 1.2 },
    { x: "60px", r: "16deg", d: "0.04s", s: 0.8 },
    { x: "105px", r: "-12deg", d: "0.2s", s: 1 },
    { x: "-65px", r: "22deg", d: "0.28s", s: 0.6 },
    { x: "85px", r: "-20deg", d: "0.32s", s: 0.7 },
  ];

  return (
    <div className="env-root">
      <div className="env-stage">
        <div className="env-ground" data-open={stage >= 1} />
        <div className="env-scene">
          <div className={`env-piece env-back ${sink}`} />

          <div className={`env-card ${cardClass}`}>
            <div className={`env-card-inner ${inText}`}>
              <svg
                className="env-fade env-corner"
                style={{ ["--d" as string]: "0.6s" }}
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d={heartPath} fill="currentColor" />
              </svg>
              <p
                className="env-fade env-sub"
                style={{ ["--d" as string]: "0.9s" }}
              >
                {subtitle}
              </p>
              <h1
                className="env-name env-wipe"
                style={{ ["--d" as string]: "1.2s" }}
              >
                {groom}
              </h1>
              <h1
                className="env-amp env-fade"
                style={{ ["--d" as string]: "1.9s" }}
              >
                &amp;
              </h1>
              <h1
                className="env-name env-wipe"
                style={{ ["--d" as string]: "2.2s" }}
              >
                {bride}
              </h1>
              <svg
                className="env-fade env-orn"
                style={{ ["--d" as string]: "3s" }}
                viewBox="0 0 120 12"
                aria-hidden="true"
              >
                <path
                  d="M0 6h48M72 6h48"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <path
                  d="M60 10.5C55 7.5 53 5.8 53 4.2 53 2.8 54.1 2 55.3 2c1.9 0 3.6 1.3 4.7 3 1.1-1.7 2.8-3 4.7-3 1.2 0 2.3.8 2.3 2.2 0 1.6-2 3.3-7 6.3Z"
                  fill="currentColor"
                />
              </svg>
              <p
                className="env-fade env-date"
                style={{ ["--d" as string]: "3.3s" }}
              >
                {date}
              </p>
            </div>
          </div>

          <div className={`env-piece env-pocket ${sink}`}>
            <svg
              viewBox="0 0 700 500"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="envL" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="#b4706d" />
                  <stop offset="1" stopColor="#c58a85" />
                </linearGradient>
                <linearGradient id="envR" x1="1" y1="0" x2="0" y2="0">
                  <stop offset="0" stopColor="#a8645f" />
                  <stop offset="1" stopColor="#bf807b" />
                </linearGradient>
                <linearGradient id="envB" x1="0" y1="1" x2="0" y2="0">
                  <stop offset="0" stopColor="#ecd5bf" />
                  <stop offset="1" stopColor="#d2b59d" />
                </linearGradient>
              </defs>
              <polygon points="0,0 350,275 0,500" fill="url(#envL)" />
              <polygon points="700,0 350,275 700,500" fill="url(#envR)" />
              <polygon points="0,500 350,275 700,500" fill="url(#envB)" />
              <g
                stroke="rgba(92,14,27,.22)"
                strokeWidth="1.5"
                fill="none"
                strokeLinejoin="round"
              >
                <path d="M0 0 350 275 0 500" />
                <path d="M700 0 350 275 700 500" />
                <path d="M0 500 350 275 700 500" />
              </g>
              <g
                stroke="rgba(241,227,211,.85)"
                strokeWidth="2.5"
                strokeDasharray="7 9"
                strokeLinecap="round"
                fill="none"
              >
                <path d="M14 30 336 272" />
                <path d="M686 30 364 272" />
                <path d="M14 470 336 292" />
                <path d="M686 470 364 292" />
                <path d="M14 30V470" />
                <path d="M686 30V470" />
                <path d="M30 486H670" />
              </g>
            </svg>
            <svg className="env-sprig" viewBox="0 0 120 90" aria-hidden="true">
              <path
                d="M10 82C30 60 48 52 70 46"
                stroke="#4f5540"
                strokeWidth="2.5"
                fill="none"
                strokeLinecap="round"
              />
              <path d="M30 66c-8-8-8-16-4-20 8 2 10 10 4 20Z" fill="#6e7556" />
              <path d="M46 56c2-10 8-14 14-14 2 8-4 14-14 14Z" fill="#838a6a" />
              {[
                [78, 40, "#f1e3d3"],
                [96, 54, "#dcc29c"],
                [64, 22, "#b4706d"],
              ].map(([cx, cy, c], i) => (
                <g key={i} transform={`translate(${cx} ${cy})`}>
                  {[0, 72, 144, 216, 288].map((a) => (
                    <ellipse
                      key={a}
                      cy="-7"
                      rx="4.5"
                      ry="7"
                      fill={c as string}
                      stroke="rgba(92,14,27,.3)"
                      strokeWidth=".8"
                      transform={`rotate(${a})`}
                    />
                  ))}
                  <circle r="3.2" fill="#5c0e1b" />
                </g>
              ))}
            </svg>
          </div>

          <div
            className={`env-piece env-flapwrap ${stage >= 1 ? "flap-z" : ""} ${sink}`}
          >
            <div className={`env-flap ${stage >= 1 ? "flap-open" : ""}`}>
              <div className="env-flap-face env-flap-out">
                <svg
                  viewBox="0 0 700 275"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="envF" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0" stopColor="#f1e3d3" />
                      <stop offset="1" stopColor="#d9bba5" />
                    </linearGradient>
                  </defs>
                  <polygon
                    points="0,0 700,0 350,275"
                    fill="url(#envF)"
                    stroke="rgba(92,14,27,.25)"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M26 14 350 244 674 14"
                    stroke="rgba(255,255,255,.8)"
                    strokeWidth="2.5"
                    strokeDasharray="7 9"
                    strokeLinecap="round"
                    fill="none"
                  />
                </svg>
              </div>
              <div className="env-flap-face env-flap-in" />
            </div>
          </div>

          <div className={`env-piece env-sealwrap ${sink}`}>
            <div
              className={`env-seal ${stage >= 1 ? "seal-broken" : "seal-idle"}`}
            >
              <svg
                className="env-leaves"
                viewBox="0 0 160 100"
                aria-hidden="true"
              >
                <g fill="#6e7556">
                  <path d="M80 62C58 68 34 60 18 40 44 32 68 42 80 62Z" />
                  <path d="M80 62C102 68 126 60 142 40 116 32 92 42 80 62Z" />
                </g>
              </svg>
              <svg
                className="env-heart-svg"
                viewBox="0 0 100 100"
                aria-hidden="true"
              >
                <defs>
                  <radialGradient id="envWax" cx="35%" cy="28%" r="80%">
                    <stop offset="0" stopColor="#a8404c" />
                    <stop offset="0.55" stopColor="#6e1424" />
                    <stop offset="1" stopColor="#450a14" />
                  </radialGradient>
                </defs>
                <path
                  d="M50 90C19 67 5 49 5 32 5 18 16 8 30 8c9 0 16 5 20 12 4-7 11-12 20-12 14 0 25 10 25 24 0 17-14 35-45 58Z"
                  fill="url(#envWax)"
                />
                <path
                  d="M50 80C26 61 14 47 14 33c0-9 7-16 16-16 8 0 15 5 20 13"
                  fill="none"
                  stroke="rgba(255,255,255,.25)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <text
                  x="50"
                  y="55"
                  textAnchor="middle"
                  fontFamily="'Pinyon Script', cursive"
                  fontSize="25"
                  fill="rgba(241,227,211,.95)"
                >
                  L&amp;O
                </text>
              </svg>
            </div>
          </div>

          {stage >= 1 && (
            <div className="env-hearts" aria-hidden="true">
              {hearts.map((h, i) => (
                <svg
                  key={i}
                  viewBox="0 0 24 24"
                  className="env-heart"
                  style={
                    {
                      "--x": h.x,
                      "--r": h.r,
                      "--s": h.s,
                      animationDelay: h.d,
                    } as CSSProperties
                  }
                >
                  <path d={heartPath} fill={i % 2 ? "#b4706d" : "#5c0e1b"} />
                </svg>
              ))}
            </div>
          )}

          {stage === 0 && (
            <button
              type="button"
              className="env-hit"
              onClick={open}
              aria-label={openLabel}
            />
          )}
        </div>

        <div className="env-hint-slot">
          <span className={`env-hint ${stage === 0 ? "" : "is-gone"}`}>
            {openLabel}
          </span>
          <span
            className={`env-cue ${stage >= 4 ? "is-on" : ""}`}
            aria-hidden="true"
          >
            <svg viewBox="0 0 24 24" width="22" height="22">
              <path
                d="m6 9 6 6 6-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </span>
        </div>
      </div>
    </div>
  );
};

const envelopeCss = `
.env-root { width: 100%; display: flex; justify-content: center; --ease: cubic-bezier(0.22,0.61,0.36,1); --smooth: cubic-bezier(0.65,0,0.25,1); }
.env-stage { width: min(560px, 88vw); position: relative; padding-top: clamp(40px,10vh,120px); }
.env-ground { position: absolute; left: 8%; right: 8%; bottom: 52px; height: 36px; background: radial-gradient(ellipse at center, rgba(92,14,27,0.26), transparent 70%); filter: blur(6px); transition: opacity 1.2s ease, transform 1.2s ease; }
.env-ground[data-open="true"] { opacity: .3; transform: scaleX(.8); }
.env-scene { position: relative; width: 100%; aspect-ratio: 7/5; animation: envFloat 7s ease-in-out infinite; }
@media (max-width: 600px) { .env-scene { aspect-ratio: 6/5; } }
@keyframes envFloat { 0%,100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
.env-piece { position: absolute; inset: 0; transition: transform 1.5s cubic-bezier(.5,0,.3,1), opacity 1.2s ease .2s; }
.env-piece.is-sunk { transform: translateY(28%) scale(.94); opacity: 0; pointer-events: none; }
.env-back { z-index: 0; border-radius: 10px; background: radial-gradient(circle at 10px 10px, rgba(255,255,255,.16) 2px, transparent 2.5px) 0 0/22px 22px, linear-gradient(180deg, #5f6649, #7d8564); box-shadow: 0 26px 60px rgba(92,14,27,.25), 0 4px 10px rgba(92,14,27,.12); }
.env-pocket { z-index: 3; filter: drop-shadow(0 -2px 6px rgba(92,14,27,.14)); }
.env-pocket > svg:first-child { width: 100%; height: 100%; display: block; border-radius: 10px; }
.env-sprig { position: absolute; left: 3%; bottom: 3%; width: 24%; height: auto; overflow: visible; filter: drop-shadow(0 2px 3px rgba(60,20,20,.25)); }
.env-flapwrap { z-index: 5; perspective: 1600px; height: 55%; bottom: auto; }
.env-flapwrap.flap-z { animation: flapZ 1.2s steps(1,end) forwards; }
@keyframes flapZ { 0% { z-index: 5; } 50% { z-index: 1; } 100% { z-index: 1; } }
.env-flap { position: absolute; inset: 0; transform-origin: top center; transform-style: preserve-3d; }
.env-flap.flap-open { animation: flapOpen 1.2s cubic-bezier(.4,0,.2,1) forwards; }
@keyframes flapOpen { from { transform: rotateX(0); } to { transform: rotateX(-180deg); } }
.env-flap-face { position: absolute; inset: 0; backface-visibility: hidden; -webkit-backface-visibility: hidden; }
.env-flap-out svg { width: 100%; height: 100%; display: block; }
.env-flap-in { clip-path: polygon(0 0,100% 0,50% 100%); background: radial-gradient(circle at 10px 10px, rgba(255,255,255,.18) 2px, transparent 2.5px) 0 0/22px 22px, linear-gradient(180deg, #5f6649, #7d8564); transform: rotateX(180deg); }
.env-sealwrap { z-index: 6; inset: auto; left: 50%; top: 55%; width: 17%; aspect-ratio: 1; translate: -50% -50%; }
.env-sealwrap.is-sunk { transform: translateY(34%) scale(.92); }
.env-seal { position: relative; width: 100%; height: 100%; filter: drop-shadow(0 6px 8px rgba(60,10,20,.4)); }
.env-heart-svg { width: 100%; height: 100%; display: block; overflow: visible; position: relative; }
.env-leaves { position: absolute; left: -32%; top: 20%; width: 164%; height: auto; display: block; }
.seal-idle { animation: sealBeat 1.8s ease-in-out infinite; }
@keyframes sealBeat { 0%,100% { transform: scale(1); } 15% { transform: scale(1.12); } 30% { transform: scale(1); } 45% { transform: scale(1.08); } }
.seal-broken { animation: sealBreak .9s cubic-bezier(.4,0,.2,1) forwards; }
@keyframes sealBreak { 0% { transform: scale(1); opacity: 1; } 30% { transform: scale(1.18); opacity: 1; } 100% { transform: translateY(60%) scale(.5); opacity: 0; } }
.env-hearts { position: absolute; left: 50%; top: 55%; width: 0; height: 0; z-index: 9; pointer-events: none; }
.env-heart { position: absolute; left: -11px; top: -11px; width: 22px; height: 22px; opacity: 0; animation: heartFly 2.2s var(--ease) forwards; }
@keyframes heartFly { 0% { opacity: 0; transform: translate(0,0) scale(.2) rotate(0); } 15% { opacity: 1; } 100% { opacity: 0; transform: translate(var(--x),-240px) scale(calc(var(--s)*1.5)) rotate(var(--r)); } }
.env-card { position: absolute; z-index: 2; left: 6%; right: 6%; top: 8%; bottom: 6%; container-type: inline-size; border-radius: 10px; background: radial-gradient(ellipse at 30% 0%, rgba(255,255,255,.7), transparent 60%), var(--cream-soft); box-shadow: 0 10px 30px rgba(92,14,27,.18); transition: transform 1.5s var(--smooth), box-shadow 1.4s ease; }
.env-card::before { content: ""; position: absolute; inset: 10px; border: 1.5px dashed rgba(110,117,86,.65); border-radius: 6px; pointer-events: none; }
.env-card.card-peek { transform: translateY(-44%); }
.env-card.card-front { z-index: 8; transform: translateY(-12%) scale(1.12); transition: transform 1.7s var(--smooth), box-shadow 1.4s ease; box-shadow: 0 30px 70px rgba(92,14,27,.3); }
.env-card-inner { height: 100%; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 6% 8%; color: var(--bordeaux); }
.env-corner { width: 5cqw; color: var(--rose); margin-bottom: 1.5cqw; }
.env-sub { font-family: 'Quattrocento', serif; font-style: italic; font-size: clamp(.85rem,3.6cqw,1.1rem); letter-spacing: .06em; margin: 0 0 2cqw; color: var(--mauve); }
.env-name, .env-amp { font-family: 'Pinyon Script', cursive; font-weight: 400; margin: 0; line-height: 1.05; padding: 0 .25em; letter-spacing: .02em; }
.env-name { font-size: clamp(2.4rem,15cqw,5.6rem); }
.env-amp { font-size: clamp(1.4rem,8cqw,2.8rem); color: var(--rose); line-height: .9; }
.env-orn { width: 28cqw; color: var(--rose); margin: 3cqw 0 2cqw; }
.env-date { font-family: 'Quattrocento', serif; font-size: clamp(.62rem,2.5cqw,.85rem); letter-spacing: .22em; margin: 0; color: var(--bordeaux); }
.env-fade { opacity: 0; transform: translateY(8px); filter: blur(6px); }
.is-in .env-fade { opacity: 1; transform: none; filter: blur(0); transition: opacity 1.1s var(--ease) var(--d), transform 1.1s var(--ease) var(--d), filter 1.1s var(--ease) var(--d); }
.env-wipe { clip-path: inset(-25% 100% -25% -10%); }
.is-in .env-wipe { clip-path: inset(-25% -10% -25% -10%); transition: clip-path 1.5s cubic-bezier(.45,.05,.25,1) var(--d); }
.env-hit { position: absolute; inset: -6%; z-index: 20; background: none; border: 0; cursor: pointer; border-radius: 16px; }
.env-hit:focus-visible { outline: 2px solid var(--bordeaux); outline-offset: 2px; }
.env-hint-slot { position: relative; height: 64px; margin-top: 30px; text-align: center; }
.env-hint, .env-cue { position: absolute; left: 0; right: 0; top: 0; font-family: 'Quattrocento', serif; color: var(--bordeaux); transition: opacity .6s ease; }
.env-hint { font-size: .95rem; letter-spacing: .12em; animation: hintPulse 2.4s ease-in-out infinite; }
.env-hint.is-gone { opacity: 0; animation: none; }
@keyframes hintPulse { 0%,100% { opacity: .5; } 50% { opacity: 1; } }
.env-cue { opacity: 0; display: flex; justify-content: center; }
.env-cue.is-on { opacity: .8; animation: cueBob 1.8s ease-in-out infinite; }
@keyframes cueBob { 0%,100% { transform: translateY(0); } 50% { transform: translateY(6px); } }
@media (prefers-reduced-motion: reduce) {
  .env-scene, .seal-idle, .env-hint, .env-cue.is-on, .env-heart { animation: none !important; }
  .env-flap.flap-open, .seal-broken { animation-duration: .01s !important; }
  .env-piece, .env-card, .is-in .env-fade, .is-in .env-wipe { transition-duration: .01s !important; transition-delay: 0s !important; }
}
`;

/* ───────────────────────────── page css ───────────────────────────── */

const pageCss = `
:root {
  --bordeaux: #5c0e1b; --rose: #b4706d; --beige: #d2b59d; --cream: #f1e3d3;
  --champagne: #dcc29c; --sage: #6e7556; --mauve: #8c6168;
  --cream-soft: #faf3ea; --ink: #3b1a1f;
}
* { margin: 0; padding: 0; box-sizing: border-box; }
html, body, #root { width: 100%; overflow-x: hidden; }
html { scroll-behavior: smooth; overflow-y: scroll; }
.page { min-height: 100vh; background: var(--cream); color: var(--ink); font-family: 'Quattrocento', Georgia, serif; font-size: 1.05rem; }
.script { font-family: 'Pinyon Script', cursive; font-weight: 400; }

.hero { min-height: 100svh; display: flex; align-items: center; justify-content: center; padding: 40px 20px 20px; background: radial-gradient(ellipse at 50% 0%, #faf3ea, var(--cream) 70%); overflow: hidden; }

.block { padding: 84px 24px; text-align: center; position: relative; transition: opacity 1.2s var(--e, ease), transform 1.2s ease; }
.block.hidden { opacity: 0; transform: translateY(40px); }
.block-inner { max-width: 760px; margin: 0 auto; }
.h2 { font-family: 'Pinyon Script', cursive; font-weight: 400; font-size: clamp(2.8rem, 9vw, 4.6rem); line-height: 1.1; color: var(--bordeaux); margin-bottom: 36px; }
.rule { display: flex; align-items: center; justify-content: center; gap: 14px; color: var(--rose); margin: 0 auto 28px; width: min(260px, 70%); }
.rule::before, .rule::after { content: ""; flex: 1; height: 1px; background: currentColor; opacity: .6; }
.rule svg { width: 14px; height: 14px; }

/* countdown: the one bold, dark moment */
.countdown { background: var(--bordeaux); color: var(--cream); }
.countdown .h2 { color: var(--champagne); }
.countdown .rule { color: var(--champagne); }
.cd-row { display: flex; justify-content: center; align-items: flex-start; gap: clamp(10px, 4vw, 36px); }
.cd-item { min-width: 0; flex: 1 1 0; max-width: 150px; padding: 22px 6px 16px; border: 1px solid rgba(220,194,156,.45); border-radius: 999px 999px 18px 18px; background: rgba(241,227,211,.05); }
.cd-value { font-size: clamp(2.2rem, 9vw, 4rem); line-height: 1; color: var(--cream); font-variant-numeric: tabular-nums; font-weight: 700; }
.cd-label { margin-top: 10px; font-size: .85rem; letter-spacing: .14em; color: var(--champagne); }

/* details */
.details { background: var(--cream-soft); }
.d-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 22px; max-width: 720px; margin: 0 auto; }
.d-card { padding: 40px 22px 34px; border: 1px solid var(--champagne); outline: 1px solid rgba(180,112,109,.35); outline-offset: -9px; border-radius: 160px 160px 18px 18px; background: var(--cream); display: flex; flex-direction: column; align-items: center; gap: 10px; }
.d-icon { width: 30px; height: 30px; color: var(--sage); }
.d-label { font-family: 'Pinyon Script', cursive; font-size: 2.2rem; color: var(--mauve); line-height: 1; }
.d-text { font-size: 1.15rem; line-height: 1.6; color: var(--ink); }
.d-text a { color: inherit; text-decoration: none; }
.btn { display: inline-block; margin-top: 10px; padding: 11px 26px; border-radius: 999px; border: 1px solid var(--bordeaux); background: var(--bordeaux); color: var(--cream); font-family: inherit; font-size: 1rem; letter-spacing: .06em; cursor: pointer; text-decoration: none; transition: background .25s, color .25s; }
.btn:hover, .btn:focus-visible { background: transparent; color: var(--bordeaux); outline: none; }
.btn.alt { background: transparent; color: var(--bordeaux); }
.btn.alt:hover, .btn.alt:focus-visible { background: var(--bordeaux); color: var(--cream); }

/* program: timeline */
.timeline { position: relative; max-width: 560px; margin: 0 auto; text-align: left; padding-left: 8px; }
.timeline::before { content: ""; position: absolute; left: 86px; top: 8px; bottom: 8px; width: 1px; background: repeating-linear-gradient(to bottom, var(--rose) 0 6px, transparent 6px 12px); }
.tl-row { display: grid; grid-template-columns: 70px 28px 1fr; align-items: start; gap: 8px; padding: 14px 0; position: relative; }
.tl-time { font-size: 1.35rem; color: var(--bordeaux); font-weight: 700; text-align: right; line-height: 1.3; }
.tl-dot { width: 13px; height: 13px; margin: 7px auto 0; border-radius: 50%; background: var(--sage); box-shadow: 0 0 0 4px var(--cream); position: relative; z-index: 1; }
.tl-title { font-size: 1.15rem; line-height: 1.45; color: var(--ink); padding-top: 2px; }

/* dress code */
.dress { background: var(--beige); background: linear-gradient(180deg, var(--cream) 0%, #e6d2bf 100%); }
.dress-card { position: relative; max-width: 960px; margin: 0 auto; padding: 56px 20px 44px; border: 1px solid var(--rose); border-radius: 26px; background: var(--cream-soft); outline: 1px solid rgba(180,112,109,.35); outline-offset: -10px; }
.dress-kicker { font-size: .95rem; letter-spacing: .5em; color: var(--mauve); padding-left: .5em; }
.dress-title { font-family: 'Pinyon Script', cursive; font-size: clamp(3.4rem, 13vw, 6.4rem); line-height: 1.05; color: var(--bordeaux); margin: 6px 0 4px; }
.dress-for { font-size: 1.4rem; letter-spacing: .45em; color: var(--bordeaux); padding-left: .45em; margin-bottom: 14px; }
.dress-tag { font-style: italic; letter-spacing: .06em; color: var(--mauve); max-width: 34ch; margin: 0 auto 30px; line-height: 1.5; }
.swatches { display: grid; grid-template-columns: repeat(7, 1fr); gap: 10px; max-width: 820px; margin: 0 auto; }
.sw { display: flex; flex-direction: column; align-items: center; gap: 12px; min-width: 0; }
.sw-dot { width: 100%; max-width: 92px; aspect-ratio: 1 / 1.02; border-radius: 48% 52% 44% 56% / 55% 46% 54% 45%; box-shadow: inset 0 0 0 1px rgba(92,14,27,.12), 0 6px 14px rgba(92,14,27,.15); }
.sw:nth-child(even) .sw-dot { border-radius: 54% 46% 56% 44% / 46% 56% 44% 54%; transform: rotate(8deg); }
.sw-name { font-size: .72rem; letter-spacing: .14em; text-transform: uppercase; color: var(--bordeaux); overflow-wrap: anywhere; }
@media (max-width: 640px) {
  .swatches { grid-template-columns: repeat(4, 1fr); row-gap: 22px; }
  .d-grid { grid-template-columns: 1fr; }
  .block { padding: 64px 18px; }
  .timeline::before { left: 78px; }
  .tl-row { grid-template-columns: 62px 28px 1fr; }
}

/* gift */
.gift { background: var(--cream-soft); }
.gift p { font-size: clamp(1.4rem, 4.4vw, 1.9rem); font-style: italic; line-height: 1.55; color: var(--bordeaux); max-width: 28ch; margin: 0 auto; }
.gift .heart { color: var(--rose); display: block; font-size: 1.6rem; margin-top: 14px; font-style: normal; }

/* upload */
.upload-card { max-width: 640px; margin: 0 auto; padding: 44px 28px; border: 1px solid var(--champagne); border-radius: 22px; background: var(--cream); }
.upload-card h3 { font-family: 'Pinyon Script', cursive; font-weight: 400; font-size: clamp(2.4rem, 8vw, 3.4rem); color: var(--bordeaux); margin-bottom: 18px; line-height: 1.1; }
.upload-card p { line-height: 1.7; color: var(--ink); margin-bottom: 26px; }
.upload-actions { display: flex; flex-direction: column; align-items: center; gap: 12px; }
.upload-actions .btn { width: min(280px, 100%); margin: 0; }

.footer { padding: 26px 14px; text-align: center; background: var(--bordeaux); color: var(--champagne); font-size: .9rem; letter-spacing: .06em; }

/* controls */
.controls { position: fixed; right: 12px; bottom: 12px; z-index: 1000; display: flex; flex-direction: column; align-items: flex-end; gap: 8px; max-width: calc(100vw - 24px); }
.pill { border: 1px solid rgba(92,14,27,.25); border-radius: 999px; background: rgba(250,243,234,.8); backdrop-filter: blur(12px); color: var(--bordeaux); box-shadow: 0 6px 18px rgba(92,14,27,.12); cursor: pointer; font-family: inherit; }
.mute { width: 34px; height: 34px; display: flex; align-items: center; justify-content: center; padding: 0; }
.mute.hint { width: auto; display: inline-flex; gap: 6px; padding: 0 14px; font-size: .72rem; font-weight: 700; letter-spacing: .04em; white-space: nowrap; }
.mute svg { width: 18px; height: 18px; display: block; flex-shrink: 0; }
.mute.hint svg { width: 14px; height: 14px; }
.lang { display: flex; gap: 4px; padding: 4px; }
.lang button { border: 0; border-radius: 999px; padding: 4px 9px; background: transparent; color: var(--mauve); cursor: pointer; font-family: inherit; font-size: .78rem; font-weight: 700; letter-spacing: .08em; }
.lang button[aria-pressed="true"] { background: var(--bordeaux); color: var(--cream); }
.controls button:focus-visible, .btn:focus-visible { outline: 2px solid var(--bordeaux); outline-offset: 2px; }
@media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } .block { transition: none; } .block.hidden { opacity: 1; transform: none; } }
`;

/* ───────────────────────── main component ───────────────────────── */

const heartSvg = (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path
      d="M12 21C5 15.5 2.5 12 2.5 8.6 2.5 6 4.5 4.2 6.8 4.2c1.9 0 3.7 1.1 5.2 3.2 1.5-2.1 3.3-3.2 5.2-3.2 2.3 0 4.3 1.8 4.3 4.4C21.5 12 19 15.5 12 21Z"
      fill="currentColor"
    />
  </svg>
);

const Invitation = () => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioStartedRef = useRef(false);
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft());
  const [isMuted, setIsMuted] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [language, setLanguage] = useState<Language>("en");
  const photosAlbumUrl = "https://example.com/luna-orion-photos";
  const videosAlbumUrl = "https://example.com/luna-orion-videos";
  const t = translations[language];

  const [seen, setSeen] = useState<Record<SectionKey, boolean>>({
    countdown: false,
    details: false,
    program: false,
    dress: false,
    gift: false,
    upload: false,
  });
  const refs = useRef<Record<SectionKey, HTMLElement | null>>({
    countdown: null,
    details: null,
    program: null,
    dress: null,
    gift: null,
    upload: null,
  });

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  useEffect(() => {
    const timer = window.setInterval(() => setTimeLeft(getTimeLeft()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          const s = e.target.getAttribute("data-section") as SectionKey | null;
          if (s && e.isIntersecting) {
            setSeen((p) => (p[s] ? p : { ...p, [s]: true }));
          }
        });
      },
      { threshold: 0.15 },
    );
    sectionOrder.forEach((s) => {
      const n = refs.current[s];
      if (n) observer.observe(n);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (audioRef.current) audioRef.current.muted = isMuted;
  }, [isMuted]);

  const startMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;
    try {
      audio.volume = 0.25;
      audio.muted = false;
      audio.currentTime = 0;
      audio.loop = true;
      await audio.play();
      audioStartedRef.current = true;
      setIsMuted(false);
      setHasInteracted(true);
    } catch {
      audioStartedRef.current = false;
    }
  };

  const handleAudioClick = () => {
    if (!audioStartedRef.current) {
      void startMusic();
      return;
    }
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = !audio.muted;
    setIsMuted(audio.muted);
  };

  const showTapHint = !hasInteracted;
  const openUrl = (url: string) =>
    window.open(url, "_blank", "noopener,noreferrer");
  const sec = (key: SectionKey) => ({
    ref: (n: HTMLElement | null) => {
      refs.current[key] = n;
    },
    "data-section": key,
    className: `block ${key} ${seen[key] ? "" : "hidden"}`,
  });

  return (
    <>
      <link
        href="https://fonts.googleapis.com/css2?family=Pinyon+Script&family=Quattrocento:wght@400;700&display=swap"
        rel="stylesheet"
      />
      <audio
        ref={audioRef}
        src="/music.mp3"
        loop
        preload="auto"
        style={{ display: "none" }}
      />
      <style>{pageCss + envelopeCss}</style>

      <div className="page">
        <div className="controls">
          <button
            type="button"
            onClick={handleAudioClick}
            className={`pill mute ${showTapHint ? "hint" : ""}`}
            aria-label={
              showTapHint
                ? t.startMusicLabel
                : isMuted
                  ? t.unmuteLabel
                  : t.muteLabel
            }
          >
            {showTapHint ? (
              <>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    d="M4 9.5v5h3.5l4.5 3.5V6L7.5 9.5H4Zm9.3 0.7a3.9 3.9 0 0 1 0 4.6 1.1 1.1 0 0 0 1.8 1.2 5.9 5.9 0 0 0 0-7.1 1.1 1.1 0 0 0-1.8 1.2Z"
                    fill="currentColor"
                  />
                </svg>
                {t.startMusicLabel}
              </>
            ) : isMuted ? (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M4 9.5v5h3.5l4.5 3.5V6L7.5 9.5H4Zm11.4 1.2 1.2-1.2-1.2-1.2 1.2-1.2 1.2 1.2 1.2-1.2 1.2 1.2-1.2 1.2 1.2 1.2-1.2 1.2-1.2-1.2-1.2 1.2-1.2-1.2Z"
                  fill="currentColor"
                />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M4 9.5v5h3.5l4.5 3.5V6L7.5 9.5H4Zm9.3 0.7a3.9 3.9 0 0 1 0 4.6 1.1 1.1 0 0 0 1.8 1.2 5.9 5.9 0 0 0 0-7.1 1.1 1.1 0 0 0-1.8 1.2Zm2.2-2.3a8.1 8.1 0 0 1 0 10.2 1.1 1.1 0 0 0 1.8 1.2 10.2 10.2 0 0 0 0-12.7 1.1 1.1 0 0 0-1.8 1.2Z"
                  fill="currentColor"
                />
              </svg>
            )}
          </button>
          <div role="group" aria-label={t.languageLabel} className="pill lang">
            {(["en", "fr"] as Language[]).map((l) => (
              <button
                key={l}
                type="button"
                onClick={() => setLanguage(l)}
                aria-pressed={language === l}
              >
                {l.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        <main>
          <section className="hero">
            <Envelope
              subtitle={t.heroSubtitle}
              groom="Luna"
              bride="Orion"
              date={t.heroDate}
              openLabel={t.openLabel}
              onOpen={() => void startMusic()}
            />
          </section>

          {/* Countdown */}
          <section {...sec("countdown")}>
            <div className="block-inner">
              <h2 className="h2">{t.countdownHeading}</h2>
              <div className="cd-row">
                {[timeLeft.days, timeLeft.hours, timeLeft.minutes].map(
                  (v, i) => (
                    <div className="cd-item" key={t.countdownLabels[i]}>
                      <div className="cd-value">
                        {String(v).padStart(2, "0")}
                      </div>
                      <div className="cd-label">{t.countdownLabels[i]}</div>
                    </div>
                  ),
                )}
              </div>
            </div>
          </section>

          {/* Details */}
          <section {...sec("details")}>
            <div className="block-inner">
              <h2 className="h2">{t.detailsHeading}</h2>
              <div className="d-grid">
                <div className="d-card">
                  <svg
                    className="d-icon"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      d="M12 2.5C8.962 2.5 6.5 4.96 6.5 8c0 4.66 5.5 11.23 5.5 11.23S17.5 12.66 17.5 8c0-3.04-2.46-5.5-5.5-5.5Zm0 7.75a2.25 2.25 0 1 1 0-4.5 2.25 2.25 0 0 1 0 4.5Z"
                      fill="currentColor"
                    />
                  </svg>
                  <span className="d-label">{t.locationLabel}</span>
                  <a
                    className="d-text"
                    href={mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {t.locationTitle}
                    <br />
                    {t.locationSubtitle}
                  </a>
                  <button
                    type="button"
                    className="btn"
                    onClick={() => openUrl(mapsUrl)}
                  >
                    {t.mapsButtonLabel}
                  </button>
                </div>
                <div className="d-card">
                  <svg
                    className="d-icon"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <circle
                      cx="12"
                      cy="12"
                      r="8"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />
                    <path
                      d="M12 7.5v4.5l3 1.8"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span className="d-label">{t.dateLabel}</span>
                  <span className="d-text">
                    {t.dateText[0]}
                    <br />
                    {t.dateText[1]}
                  </span>
                </div>
              </div>
            </div>
          </section>

          {/* Program */}
          <section {...sec("program")}>
            <div className="block-inner">
              <h2 className="h2">{t.programHeading}</h2>
              <div className="timeline">
                {t.programItems.map((item) => (
                  <div className="tl-row" key={item.time}>
                    <span className="tl-time">{item.time}</span>
                    <span className="tl-dot" />
                    <span className="tl-title">{item.title}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Dress code */}
          <section {...sec("dress")}>
            <div className="dress-card">
              <div className="dress-kicker">{t.dressKicker.toUpperCase()}</div>
              <h2 className="dress-title">{t.dressHeading}</h2>
              <div className="dress-for">{t.dressFor.toUpperCase()}</div>
              <p className="dress-tag">{t.dressTagline}</p>
              <div className="swatches">
                {palette.map((c) => (
                  <div className="sw" key={c.key}>
                    <span
                      className="sw-dot"
                      style={{
                        background:
                          c.key === "champagne"
                            ? `linear-gradient(135deg, #e9d4b0, ${c.hex} 50%, #cfae82)`
                            : c.hex,
                      }}
                    />
                    <span className="sw-name">{c[language]}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Gift */}
          <section {...sec("gift")}>
            <div className="block-inner gift">
              <p>{t.giftText}</p>
              <span className="heart">♥</span>
            </div>
          </section>

          {/* Upload */}
          <section {...sec("upload")}>
            <div className="upload-card">
              <h3>{t.uploadHeading}</h3>
              <p>{t.uploadDescription}</p>
              <div className="upload-actions">
                <button
                  type="button"
                  className="btn"
                  onClick={() => openUrl(photosAlbumUrl)}
                >
                  {t.photosButtonLabel}
                </button>
                <button
                  type="button"
                  className="btn alt"
                  onClick={() => openUrl(videosAlbumUrl)}
                >
                  {t.videosButtonLabel}
                </button>
              </div>
            </div>
          </section>
        </main>

        <footer className="footer">{t.footerText}</footer>
      </div>
    </>
  );
};

export default Invitation;
