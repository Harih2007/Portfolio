import type { CSSProperties } from "react";

export const ACID = "#C6F135";
export const PAPER = "#F2F2F0";
export const PANEL = "#0C0C0E";
/** The one alert tone, reserved for things that have gone wrong. */
export const ALERT = "#FF5A4F";

/** Scenes are drawn on a 400×360 board and cropped to fill their panel. */
export const BOARD = {
  viewBox: "0 0 400 360",
  preserveAspectRatio: "xMidYMid slice",
} as const;

/** Typed helper for passing CSS custom properties to animation classes. */
export function vars(values: Record<`--${string}`, string>): CSSProperties {
  return values as CSSProperties;
}
