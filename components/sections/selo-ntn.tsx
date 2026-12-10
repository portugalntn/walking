"use client";

import { useId } from "react";
import { Leaf } from "lucide-react";

/**
 * Selo NTN «Caminhar com propósito» (10/12/2026): o índice de sustentabilidade do produto, num selo
 * redondo para o topo da página (computador) ou numa linha dos factos (telemóvel). Só aparece quando
 * o produto tem índice, isto é, uma avaliação «Revista» e completa no FLOW. Leva à secção #sustainability.
 */
type Props = {
  score: number;
  locale: "pt" | "en" | "es";
  /** O texto à volta do selo, já na língua (ex.: «Caminhar com propósito»). */
  ring: string;
  /** Rótulo curto (ex.: «Índice NTN»). */
  label: string;
};

export const notaSelo = (v: number, locale: string) => v.toFixed(1).replace(".", locale === "en" ? "." : ",");

/** Selo redondo, para o canto do topo no computador. */
export function SeloNtn({ score, locale, ring, label }: Props) {
  const id = useId().replace(/:/g, "");
  const texto = `PORTUGAL NTN · ${ring.toUpperCase()} · `;
  return (
    <a
      href="#sustainability"
      aria-label={`${label}: ${notaSelo(score, locale)}/5 · ${ring}`}
      className="selo-ntn"
      style={{
        position: "relative", display: "grid", placeItems: "center", width: "148px", height: "148px", borderRadius: "50%",
        background: "rgba(26,37,16,0.55)", backdropFilter: "blur(6px)", WebkitBackdropFilter: "blur(6px)",
        border: "1px solid rgba(188,207,2,0.55)", boxShadow: "0 10px 30px rgba(0,0,0,0.25)", flexShrink: 0,
      }}
    >
      <svg viewBox="0 0 148 148" width="148" height="148" aria-hidden style={{ position: "absolute", inset: 0 }}>
        <defs>
          <path id={`anel-${id}`} d="M74,74 m-58,0 a58,58 0 1,1 116,0 a58,58 0 1,1 -116,0" />
        </defs>
        <circle cx="74" cy="74" r="44" fill="none" stroke="rgba(188,207,2,0.35)" strokeWidth="1" />
        <text fill="#bccf02" style={{ fontFamily: "var(--font-ui)", fontSize: "10.2px", fontWeight: 700, letterSpacing: "0.16em" }}>
          <textPath href={`#anel-${id}`} textLength="356" lengthAdjust="spacing">{texto}</textPath>
        </text>
      </svg>
      <span style={{ position: "relative", display: "grid", justifyItems: "center", gap: "1px", color: "#fff", lineHeight: 1 }}>
        <Leaf size={15} style={{ color: "#bccf02" }} />
        <span className="font-title" style={{ fontSize: "30px", fontWeight: 900, marginTop: "3px" }}>
          {notaSelo(score, locale)}
          <small style={{ fontSize: "12px", fontWeight: 600, opacity: 0.75 }}>/5</small>
        </span>
        <span style={{ fontFamily: "var(--font-ui)", fontSize: "8.5px", fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase", opacity: 0.8, marginTop: "4px" }}>
          {label}
        </span>
      </span>
    </a>
  );
}
