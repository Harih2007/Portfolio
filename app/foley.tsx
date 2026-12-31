import { useEffect, useRef, useState } from "react";

type Effect =
  | "wood"
  | "paper"
  | "pencil"
  | "stamp"
  | "whistle"
  | "rail"
  | "brake"
  | "chess"
  | "hit"
  | "switch"
  | "hover"
  | "flight";
let ctx: AudioContext | undefined, bus: GainNode, noise: AudioBuffer;
let enabled = false,
  last = 0;
const played = new Map<Effect, number>();
function setup() {
  const audio = new AudioContext();
  const compressor = audio.createDynamicsCompressor();
  compressor.threshold.value = -14;
  compressor.ratio.value = 5;
  compressor.attack.value = 0.002;
  compressor.release.value = 0.14;
  bus = audio.createGain();
  bus.connect(compressor).connect(audio.destination);
  noise = audio.createBuffer(1, audio.sampleRate, audio.sampleRate);
  const data = noise.getChannelData(0);
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  return audio;
}
// Reuse a single noise source buffer. Every voice has a short finite envelope.
export function sound(kind: Effect = "wood") {
  if (!enabled || !ctx || document.hidden || ctx.state !== "running") return;
  const now = performance.now();
  if (
    now - (played.get(kind) ?? -1000) <
    (kind === "hover"
      ? 105
      : kind === "pencil"
        ? 110
        : kind === "whistle"
          ? 1100
          : 38)
  )
    return;
  played.set(kind, now);
  last = now;
  const audio = ctx,
    t = audio.currentTime;
  function voice(
    delay: number,
    length: number,
    from: number,
    to: number,
    level: number,
    type: "noise" | "sine" | "triangle" = "noise",
    attack = 0.003,
  ) {
    const start = t + delay,
      end = start + length,
      gain = audio.createGain();
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.linearRampToValueAtTime(level, start + attack);
    gain.gain.exponentialRampToValueAtTime(0.0001, end);
    gain.connect(bus);
    if (type === "noise") {
      const source = audio.createBufferSource(),
        filter = audio.createBiquadFilter();
      source.buffer = noise;
      filter.type = "bandpass";
      filter.Q.value = 0.76;
      filter.frequency.setValueAtTime(from, start);
      filter.frequency.exponentialRampToValueAtTime(to, end);
      source.connect(filter).connect(gain);
      source.start(start, Math.random() * 0.18, length);
    } else {
      const osc = audio.createOscillator();
      osc.type = type;
      osc.frequency.setValueAtTime(from, start);
      osc.frequency.exponentialRampToValueAtTime(to, end);
      osc.connect(gain);
      osc.start(start);
      osc.stop(end);
    }
  }
  function knock(time: number, pitch: number, size: number) {
    voice(time, 0.115, pitch, pitch * 0.49, size, "triangle");
    voice(time, 0.068, pitch * 6, pitch * 2, size * 0.9);
  }
  switch (kind) {
    case "hover":
      knock(0, 1130, 0.105);
      break;
    case "switch":
      knock(0, 520, 0.58);
      knock(0.085, 1060, 0.37);
      voice(0.09, 0.37, 750, 4550, 0.34, "noise", 0.075);
      break;
    case "stamp":
      voice(0, 0.2, 184, 58, 0.79, "sine");
      voice(0.005, 0.23, 1080, 240, 0.83);
      knock(0.08, 382, 0.27);
      break;
    case "pencil":
      voice(0, 0.145, 3600, 1100, 0.31, "noise", 0.017);
      voice(0.077, 0.087, 1900, 3800, 0.16);
      break;
    case "flight":
    case "paper":
      voice(0, 0.32, 800, 4600, 0.42, "noise", 0.045);
      voice(0.09, 0.29, 4800, 620, 0.31, "noise", 0.04);
      voice(0.159, 0.115, 3140, 1400, 0.24);
      if (kind === "flight") voice(0.2, 0.53, 460, 3900, 0.26, "noise", 0.14);
      break;
    case "whistle":
      for (const f of [472, 479, 705]) {
        voice(0, 0.8, f * 0.94, f * 1.065, 0.145, "sine", 0.115);
      }
      voice(0, 0.78, 1030, 2760, 0.27, "noise", 0.1);
      break;
    case "brake":
      voice(0, 0.58, 3250, 460, 0.33, "noise", 0.047);
      knock(0.24, 253, 0.24);
      break;
    case "rail":
      knock(0, 193, 0.28);
      knock(0.072, 298, 0.185);
      voice(0, 0.19, 450, 135, 0.24);
      break;
    case "chess":
      knock(0, 565, 0.6);
      knock(0.036, 336, 0.37);
      break;
    case "hit":
      voice(0, 0.19, 3200, 600, 0.6);
      voice(0, 0.127, 910, 238, 0.37, "sine");
      break;
    default:
      knock(0, 665, 0.34);
      knock(0.038, 401, 0.23);
  }
}

export function SoundSwitch() {
  const [on, setOn] = useState(false),
    [level, setLevel] = useState(70),
    [panel, show] = useState(false),
    [error, fail] = useState(false);
  const timer = useRef(0);
  function reveal() {
    show(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => show(false), 4100);
  }
  function volume(n: number) {
    setLevel(n);
    if (ctx) bus.gain.setTargetAtTime(n / 100, ctx.currentTime, 0.014);
    try {
      localStorage.hariVolume = String(n);
    } catch {}
  }
  async function change() {
    if (enabled) {
      enabled = false;
      setOn(false);
      show(false);
      if (ctx) bus.gain.setTargetAtTime(0, ctx.currentTime, 0.01);
      return;
    }
    try {
      ctx ??= setup();
      if (ctx.state !== "running") await ctx.resume();
      enabled = true;
      fail(false);
      setOn(true);
      volume(level);
      sound("switch");
      reveal();
    } catch {
      fail(true);
      reveal();
    }
  }
  useEffect(() => {
    try {
      const v = Number(localStorage.hariVolume);
      if (v >= 1 && v <= 100) setLevel(v);
    } catch {}
    return () => {
      clearTimeout(timer.current);
      enabled = false;
      void ctx?.close();
      ctx = undefined;
    };
  }, []);
  useEffect(() => {
    if (!on) return;
    function over(e: PointerEvent) {
      if (e.pointerType !== "mouse") return;
      const el = (e.target as Element).closest(
        "button,a,.poster,.shot,.bend path",
      );
      if (
        !el ||
        el.contains(e.relatedTarget as Node | null) ||
        el.closest(".mixer,.progress")
      )
        return;
      sound(
        el.matches(".shot,.hobbies button,.poster")
          ? "paper"
          : el.closest(".planet,.bend")
            ? "pencil"
            : "hover",
      );
    }
    function click(e: MouseEvent) {
      const target = (e.target as Element).closest("button,a");
      if (!target || target.closest(".mixer") || performance.now() - last < 65)
        return;
      sound(
        target.matches(".theme")
          ? "switch"
          : target.matches("a, .hobbies button")
            ? "paper"
            : "wood",
      );
    }
    function unlock(e: PointerEvent) {
      if (e.pointerType !== "mouse" && (e.target as Element).closest(".bend"))
        sound("pencil");
      if (ctx && ctx.state !== "running") void ctx.resume().catch(() => {});
    }
    document.addEventListener("pointerover", over, { passive: true });
    document.addEventListener("pointerdown", unlock, { passive: true });
    document.addEventListener("click", click);
    return () => {
      document.removeEventListener("pointerover", over);
      document.removeEventListener("pointerdown", unlock);
      document.removeEventListener("click", click);
    };
  }, [on]);
  return (
    <div
      className="mixer"
      onPointerEnter={(e) => {
        if (on && e.pointerType === "mouse") reveal();
      }}
      onFocus={() => {
        if (on) reveal();
      }}
    >
      <button
        className="sound"
        onClick={change}
        aria-pressed={on}
        onKeyDown={(e) => {
          if (on && e.key === "ArrowDown") {
            e.preventDefault();
            reveal();
            const mixer = e.currentTarget.parentElement;
            requestAnimationFrame(() => mixer?.querySelector("input")?.focus());
          }
        }}
        aria-label="Sound effects"
        title={on ? "Mute sounds" : "Turn on sounds"}
      >
        <svg
          viewBox="0 0 24 24"
          stroke="currentColor"
          fill="none"
          strokeWidth="1.65"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M3 9H7L12 5V19L7 15H3Z" />
          {on ? (
            <>
              <path className="wave-a" d="M16 9Q19 12 16 15" />
              <path className="wave-b" d="M19 6Q24 12 19 18" />
            </>
          ) : (
            <path d="M16 10L21 15M21 10L16 15" />
          )}
        </svg>
      </button>
      {panel &&
        (error ? (
          <span className="level" role="status">
            Audio unavailable
          </span>
        ) : (
          on && (
            <label className="level" onPointerMove={reveal}>
              Volume{" "}
              <input
                type="range"
                min="1"
                max="100"
                value={level}
                onChange={(e) => {
                  reveal();
                  volume(+e.target.value);
                  sound();
                }}
              />
              {level}%
            </label>
          )
        ))}
    </div>
  );
}
