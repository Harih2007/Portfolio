import { Walker } from "./map";
export function Pal({
  pose,
}: {
  pose: "peek" | "detective" | "serve" | "wave";
}) {
  return (
    <svg
      aria-hidden="true"
      className={"pal " + pose}
      viewBox="-25 -63 72 68"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    >
      <Walker props />
    </svg>
  );
}
