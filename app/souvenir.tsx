import { useEffect, useRef, useState } from "react";
import { tick } from "./studio";
import { symbols, collected } from "./collection";
import { chapters, desk } from "./guide";
import { brim, band } from "./identity";

import { Pad, loadSketch } from "./pad";
function Landscape() {
  return (
    <g
      stroke="#242321"
      strokeLinejoin="round"
      strokeLinecap="round"
      strokeWidth="3"
      fill="none"
    >
      <circle cx="488" cy="237" r="62" fill="#f7c86e" stroke="none" />
      <path
        d="M36 353L130 249L162 277L234 205L361 311L416 266L465 313L530 269L689 358"
        fill="#d6dfda"
      />
      <path d="M185 254L234 205L296 257L242 236L228 250L213 237Z" fill="#fff" />
      <path d="M44 371Q210 260 339 339T710 325V400H44Z" fill="#98aea8" />
      <path d="M66 318L90 298L114 318M104 289L136 266L164 289M425 191l16 6 12-11M470 171l11 7 12-9" />
      <g transform="translate(65 292)">
        <path
          d="M0 52H128V99H0ZM139 52H273V99H139ZM283 99V20H371V48H496Q517 50 518 74V99Z"
          fill="#363837"
        />
        <path
          d="M278 20H379L365 8H290ZM432 47V22H421V9H470V22H459V47Z"
          fill="#494c4a"
        />
        <path d="M303 32H333V56H303ZM344 32H360V56H344Z" fill="#efbb66" />
        {Array.from({ length: 10 }, (_, i) => (
          <rect
            key={i}
            x={8 + i * 26 + (i > 4 ? 9 : 0)}
            y="63"
            width="16"
            height="19"
            fill="#ffe3a5"
          />
        ))}
        <path d="M0 95H511L541 121H516L496 105H0Z" fill="#c0674e" />
        {[23, 105, 162, 250, 322, 375, 428, 484].map((x, i) => (
          <g key={x}>
            <circle
              cx={x}
              cy={i > 3 ? 100 : 108}
              r={i > 3 ? 21 : 13}
              fill="#fff9ea"
            />
            <circle cx={x} cy={i > 3 ? 100 : 108} r="5" fill="#262525" />
          </g>
        ))}
        <path d="M322 100H484" strokeWidth="6" />
        <path
          d="M435 -4Q462 -34 414 -36T338 -62T270 -68"
          strokeDasharray="6 8"
        />
      </g>
      <path d="M40 415H703M40 429H703" />
      <path d="M44 422H701" strokeDasharray="4 17" strokeWidth="12" />
    </g>
  );
}
export default function Souvenir({
  drawing,
  active,
}: {
  drawing: boolean;
  active: number;
}) {
  const card = useRef<SVGSVGElement>(null),
    [chapter, select] = useState(active),
    [name, personalize] = useState(""),
    [include, show] = useState(true),
    [status, message] = useState("");
  const [lines] = useState(loadSketch),
    [stamps] = useState(collected);
  useEffect(() => {
    message("");
  }, [chapter, include, name]);
  async function download() {
    if (!card.current) return;
    const svg = new XMLSerializer().serializeToString(card.current);
    const object = URL.createObjectURL(
      new Blob([svg], { type: "image/svg+xml;charset=utf-8" }),
    );
    try {
      const img = new Image();
      img.src = object;
      await img.decode();
      const canvas = document.createElement("canvas");
      canvas.width = 2400;
      canvas.height = 1500;
      const ctx = canvas.getContext("2d")!;
      ctx.drawImage(img, 0, 0, 2400, 1500);
      const png = await new Promise<Blob>((resolve, reject) =>
        canvas.toBlob((b) => (b ? resolve(b) : reject()), "image/png"),
      );
      const link = document.createElement("a");
      link.href = URL.createObjectURL(png);
      link.download = "Hari-" + chapters[chapter][0] + ".png";
      document.body.append(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(link.href), 30000);
      message("PNG ready");
      tick("stamp");
    } catch {
      message("Couldn’t create the PNG. Please try again.");
    } finally {
      URL.revokeObjectURL(object);
    }
  }
  if (drawing)
    return (
      <div className="drawing-page">
        <div>
          <small>Pencil & paper</small>
          <h2>In the margins</h2>
          <p>
            Sketch with your finger, mouse or pen. The same drawing appears in
            the margin of About and on your souvenir. It stays in this browser
            tab.
          </p>
        </div>
        <Pad />
      </div>
    );
  return (
    <article className="souvenir">
      <small>Take a piece of the journey</small>
      <h2>Your postcard</h2>
      <svg
        className="print-card"
        ref={card}
        width="1200"
        height="750"
        viewBox="0 0 1200 750"
        role="img"
        aria-label="Personalized postcard with an illustrated steam train, favorite chapter and stamps"
        fontFamily="Arial, sans-serif"
        fill="#242321"
      >
        <rect width="1200" height="750" fill="#fffaf0" />
        <rect
          x="17"
          y="17"
          width="1166"
          height="716"
          fill="none"
          stroke="#242321"
          strokeWidth="2"
        />
        <path
          stroke="#998e7b"
          d="M724 45V545M45 575H1155"
          strokeDasharray="5 8"
          strokeWidth="2"
        />
        <text
          x="49"
          y="89"
          fontFamily="monospace"
          letterSpacing="4"
          fontSize="22"
        >
          HARIHARAN G V / SKETCHBOOK
        </text>
        <text x="44" y="161" fontSize="66" fontWeight="900">
          {chapters[chapter][1]}
        </text>
        <Landscape />
        <text
          x="48"
          y="510"
          fontFamily="Georgia,serif"
          fontStyle="italic"
          fontSize="32"
        >
          {name.trim()
            ? "For " + name.trim() + "  —  Hari"
            : "Thanks for riding along. — Hari"}
        </text>
        <g
          transform="translate(984 60) rotate(12 75 45)"
          stroke="#242321"
          strokeWidth="4"
        >
          <path d={brim} fill="#f8c965" />
          <path d={band} fill="#c2674a" />
        </g>
        <text x="773" y="100" fontFamily="monospace" fontSize="21">
          CHAPTER 0{chapter + 1}
        </text>
        {include && lines.length > 0 ? (
          <svg x="754" y="186" width="400" height="320" viewBox="0 0 400 320">
            <g
              fill="none"
              stroke="#242321"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {lines.map((d, i) => (
                <path d={d} key={i} />
              ))}
            </g>
          </svg>
        ) : (
          <g fontFamily="Georgia,serif" fontSize="38" fontStyle="italic">
            <text x="783" y="290">
              As long as I live,
            </text>
            <text x="783" y="348">
              there are infinite
            </text>
            <text x="783" y="406">
              chances.
            </text>
            <path
              d="M775 431Q886 407 1093 424"
              stroke="#b45839"
              strokeWidth="3"
              fill="none"
            />
          </g>
        )}
        <text
          x="49"
          y="666"
          fontSize="22"
          letterSpacing="2"
          fontFamily="monospace"
        >
          MY STAMPS
        </text>
        {stamps.map((i, j) => (
          <g
            key={i}
            transform={
              "translate(" +
              (260 + 101 * j) +
              " 616) scale(1.65) rotate(" +
              (((i * 11) % 23) - 10) +
              " 20 20)"
            }
            stroke="#a64b34"
            strokeWidth="2.3"
            strokeLinejoin="round"
            strokeLinecap="round"
            fill="none"
          >
            <circle cx="20" cy="20" r="24" strokeDasharray="1 4" />
            <path d={symbols[i]} />
          </g>
        ))}
        {!stamps.length && (
          <text
            x="280"
            y="666"
            fontFamily="Georgia,serif"
            fontStyle="italic"
            fontSize="29"
          >
            The journey begins here.
          </text>
        )}
      </svg>
      <div className="print-tools">
        <label>
          For
          <input
            value={name}
            onChange={(e) => personalize(e.target.value)}
            maxLength={18}
            placeholder="Your name"
            autoComplete="off"
          />
        </label>
        <label>
          Favorite chapter{" "}
          <select value={chapter} onChange={(e) => select(+e.target.value)}>
            {chapters.map(([id, label], i) => (
              <option key={id} value={i}>
                {label}
              </option>
            ))}
          </select>
        </label>
        {lines.length > 0 ? (
          <label>
            <input
              type="checkbox"
              checked={include}
              onChange={(e) => show(e.target.checked)}
            />{" "}
            Include sketch
          </label>
        ) : (
          <button onClick={() => desk("draw")}>Add a sketch</button>
        )}
        <button className="pill" onClick={download}>
          Download PNG
        </button>
      </div>
      <small role="status">
        {status || "2400 × 1500 · Created on your device"}
      </small>
    </article>
  );
}
