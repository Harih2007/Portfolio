import { useEffect, useState } from "react";
import { CaseStudy, projects } from "./work";
import { Timeline } from "./paper";
import { fileLink } from "./files";
import { bookmark } from "./scroll";

type File = { index: number; research: boolean; origin: DOMRect };
export function Archive({ records }: { records: string[][] }) {
  const [file, show] = useState<File | null>(null);
  useEffect(() => {
    function resolve(hash: string) {
      const research = hash.startsWith("#research/");
      const index = research
        ? records.findIndex(
            ([, id]) => hash === fileLink("research", "CVE-2026-" + id),
          )
        : projects.findIndex(([name]) => hash === fileLink("project", name));
      return index < 0 ? null : { index, research };
    }
    function sync() {
      const data = resolve(location.hash);
      show(
        data && {
          ...data,
          origin: new DOMRect(innerWidth / 2, innerHeight / 2, 1, 1),
        },
      );
    }
    function click(e: MouseEvent) {
      if (
        e.defaultPrevented ||
        e.button ||
        e.ctrlKey ||
        e.metaKey ||
        e.shiftKey ||
        e.altKey
      )
        return;
      const a = (e.target as Element).closest<HTMLAnchorElement>(
        'a[href^="#"]',
      );
      if (!a) return;
      const data = resolve(a.hash);
      if (!data) return;
      e.preventDefault();
      const origin = a.getBoundingClientRect();
      a.closest("dialog")?.close();
      bookmark(a.hash, scrollY);
      show({ ...data, origin });
    }
    sync();
    window.addEventListener("hashchange", sync);
    document.addEventListener("click", click, true);
    return () => {
      window.removeEventListener("hashchange", sync);
      document.removeEventListener("click", click, true);
    };
  }, [records]);
  if (!file) return null;
  function close() {
    show(null);
    history.replaceState(
      history.state,
      "",
      location.pathname + location.search,
    );
  }
  return file.research ? (
    <Timeline key={file.index} records={records} {...file} close={close} />
  ) : (
    <CaseStudy key={file.index} {...file} close={close} />
  );
}
