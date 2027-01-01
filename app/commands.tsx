import { useRef, useState } from "react";
import { fileLink } from "./files";
import { projects, categories } from "./work";
import { chapters, desk, type Tool } from "./guide";

export function Commands({
  records,
  email,
}: {
  records: string[][];
  email: string;
}) {
  const [query, change] = useState("");
  const [cursor, select] = useState(0);
  const [expanded, expand] = useState(false);
  const results = useRef<HTMLDivElement>(null);
  type Command = {
    name: string;
    type: string;
    url?: string;
    tool?: Tool;
    keywords?: string;
  };
  const items: Command[] = [
    {
      name: "Quick view",
      tool: "quick",
      type: "Overview",
      keywords: "recruiter resume cv",
    },
    {
      name: "Download résumé",
      url: "/assets/resume.pdf",
      type: "PDF",
      keywords: "resume cv",
    },
    {
      name: "Email Hari",
      url: "mailto:" + email,
      type: "Contact",
      keywords: email,
    },
    { name: "GitHub", url: "https://github.com/Harih2007", type: "Contact" },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/hariharan-g-v/",
      type: "Contact",
    },
    ...projects.map(([name, summary], i) => ({
      name,
      type: "Project",
      url: fileLink("project", name),
      keywords: summary + " " + categories[i].join(" "),
    })),
    ...records.map(([name, id, description]) => ({
      name,
      type: "CVE-2026-" + id,
      url: fileLink("research", "cve-2026-" + id),
      keywords: description + " security research",
    })),
    ...chapters.map(([id, name]) => ({
      name,
      type: "Chapter",
      url: "#" + id,
      keywords: id,
    })),
    { name: "Draw in the margins", type: "Sketchbook", tool: "draw" },
    { name: "Make a postcard", type: "Souvenir", tool: "print" },
    { name: "Invisible ink", type: "Sketchbook", tool: "ink" },
    { name: "How it’s made", type: "Colophon", tool: "making" },
  ];
  const words = query.trim().toLowerCase().split(/\s+/);
  const matches = items.filter((item) =>
    words.every((word) =>
      [item.name, item.keywords, item.type]
        .join(" ")
        .toLowerCase()
        .includes(word),
    ),
  );
  function move(delta: number) {
    if (!matches.length) return;
    const next = (cursor + delta + matches.length) % matches.length;
    select(next);
    results.current?.children[next]?.scrollIntoView({ block: "nearest" });
  }
  return (
    <div className="commands">
      <div className="command-line">
        <svg
          width="21"
          height="21"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          aria-hidden="true"
        >
          <circle cx="10" cy="10" r="7" />
          <path d="M15 15L22 22" />
        </svg>
        <input
          id="chapter-search"
          value={query}
          aria-label="Search portfolio"
          placeholder="Find a project, CVE or chapter"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded={expanded}
          aria-controls="matches"
          aria-activedescendant={
            expanded && matches.length ? "match-" + cursor : undefined
          }
          onFocus={() => expand(true)}
          onClick={() => expand(true)}
          onChange={(e) => {
            change(e.target.value);
            select(0);
            expand(true);
            if (results.current) results.current.scrollTop = 0;
          }}
          onKeyDown={(e) => {
            if (e.key === "Escape" && expanded) {
              e.preventDefault();
              expand(false);
              change("");
              select(0);
            } else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
              e.preventDefault();
              expand(true);
              move(e.key === "ArrowDown" ? 1 : -1);
            } else if (e.key === "Enter" && expanded) {
              e.preventDefault();
              (results.current?.children[cursor] as HTMLElement)?.click();
            }
          }}
        />
        {expanded ? (
          <button
            onClick={() => {
              change("");
              select(0);
              expand(false);
            }}
          >
            Cancel
          </button>
        ) : (
          <kbd>Ctrl / ⌘ K</kbd>
        )}
      </div>
      <div
        id="matches"
        ref={results}
        role="listbox"
        aria-label="Search results"
        hidden={!expanded}
      >
        {expanded &&
          matches.map(({ name, type, url, tool }, i) => {
            const props = {
              role: "option",
              id: "match-" + i,
              "aria-selected": cursor === i,
              onFocus: () => select(i),
              onPointerMove: () => select(i),
            };
            const title = (
              <>
                <strong>{name}</strong>
                <span>{type}</span>
              </>
            );
            return url ? (
              <a
                key={url}
                {...props}
                href={url}
                download={type === "PDF" || undefined}
                onClick={() => {
                  if (url.startsWith("#")) {
                    change("");
                    select(0);
                    expand(false);
                  }
                }}
              >
                {title}
              </a>
            ) : (
              <button key={name} {...props} onClick={() => desk(tool!)}>
                {title}
              </button>
            );
          })}
        {!matches.length && (
          <p role="status">No matches. Try a project name or “research”.</p>
        )}
      </div>
    </div>
  );
}
