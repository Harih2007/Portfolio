import { useEffect, useRef, useState } from "react";
import { sound as tick } from "./foley";

export function fileLink(kind: "project" | "research", id: string) {
  return "#" + kind + "/" + id.toLowerCase();
}
export function FileLink({ hash }: { hash: string }) {
  const [label, change] = useState("Copy link");
  const [manual, fallback] = useState("");
  const reset = useRef(0);
  useEffect(() => {
    change("Copy link");
    fallback("");
    if (
      location.hash.startsWith("#project/") ||
      location.hash.startsWith("#research/")
    )
      history.replaceState(history.state, "", hash);
    return () => clearTimeout(reset.current);
  }, [hash]);
  async function copy() {
    const url = new URL(hash, location.href).href;
    try {
      await navigator.clipboard.writeText(url);
      tick("paper");
      change("Copied ✓");
      clearTimeout(reset.current);
      reset.current = window.setTimeout(() => change("Copy link"), 1900);
    } catch {
      fallback(url);
    }
  }
  return manual ? (
    <input
      className="file-url"
      aria-label="Link to this case"
      readOnly
      value={manual}
      autoFocus
      onFocus={(e) => e.currentTarget.select()}
    />
  ) : (
    <button
      className="file-link"
      type="button"
      onClick={copy}
      aria-live="polite"
    >
      <svg
        width="17"
        height="17"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        fill="none"
        aria-hidden="true"
      >
        <path d="M10 13a5 5 0 0 0 7 .2l4-4a5 5 0 0 0-7-7l-2 2M14 11a5 5 0 0 0-7-.2l-4 4a5 5 0 0 0 7 7l2-2" />
      </svg>
      {label}
    </button>
  );
}
