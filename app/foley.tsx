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
  | "flight"
  | "preview";

let ctx: AudioContext | undefined, bus: GainNode | undefined;
// Keep effects comfortable even when the volume slider is at its maximum.
const outputLevel = (percent: number) => 0.18 * (percent / 100) ** 1.55;
const defaultLevel = 35;
// Soft, repeated textures sit underneath deliberate actions like a stamp.
const trim: Partial<Record<Effect, number>> = {
  hover: 0.32,
  rail: 0.42,
  pencil: 0.4,
  whistle: 0.44,
  wood: 0.69,
  brake: 0.52,
  preview: 0.63,
  paper: 0.64,
  flight: 0.56,
  hit: 0.62,
  stamp: 0.72,
};
const strength = (kind: Effect) => trim[kind] ?? 0.72;
const spacing: Partial<Record<Effect, number>> = {
  hover: 175,
  pencil: 210,
  rail: 310,
  whistle: 1250,
  brake: 580,
  paper: 300,
  flight: 770,
  stamp: 370,
};
let enabled = false,
  last = 0,
  gain = outputLevel(defaultLevel);
const played = new Map<Effect, number>();
const media = new Map<Effect, HTMLAudioElement>();
const routed = new Map<HTMLAudioElement, MediaElementAudioSourceNode>();
const buffers = new Map<Effect, AudioBuffer>();
const voices = new Set<AudioBufferSourceNode>();
// Small changes in pressure keep repeated mechanical sounds from feeling identical.
const pressure = new Map<Effect, number>();
const variation: Partial<Record<Effect, number>> = {
  wood: 0.027,
  rail: 0.035,
  paper: 0.038,
  pencil: 0.024,
  stamp: 0.019,
};
const url = (kind: Effect) => "/foley/" + kind + ".wav";
function element(kind: Effect) {
  let player = media.get(kind);
  if (!player) {
    player = new Audio(url(kind));
    media.set(kind, player);
  }
  return player;
}
function prepare() {
  try {
    if (!ctx || ctx.state === "closed") {
      const audio = (ctx = new AudioContext());
      bus = audio.createGain();
      bus.gain.value = gain;
      bus.connect(audio.destination);
      const kinds: Effect[] = [
        "preview",
        "wood",
        "paper",
        "pencil",
        "stamp",
        "whistle",
        "rail",
        "brake",
        "chess",
        "hit",
        "switch",
        "hover",
        "flight",
      ];
      for (const kind of kinds) {
        void fetch(url(kind))
          .then((r) => r.arrayBuffer())
          .then((data) => audio.decodeAudioData(data))
          .then((buffer) => {
            if (ctx === audio) buffers.set(kind, buffer);
          })
          .catch(() => {
            /* Native playback remains available. */
          });
      }
    }
    if (ctx.state !== "running") void ctx.resume().catch(() => {});
  } catch {
    /* Browsers without Web Audio use the media elements directly. */
  }
}
function playBuffer(kind: Effect, pan = 0, delay = 0) {
  const buffer = buffers.get(kind);
  if (!buffer || !ctx || ctx.state !== "running" || !bus) return false;
  const voice = ctx.createBufferSource();
  voice.buffer = buffer;
  const stroke = pressure.get(kind) ?? 0;
  const rate = 1 + (variation[kind] ?? 0) * [0, -0.78, 1, -0.35][stroke];
  pressure.set(kind, (stroke + 1) % 4);
  voice.playbackRate.value = rate;
  const start = ctx.currentTime + delay;
  const duration = buffer.duration / rate;
  const end = start + duration;
  const channel = ctx.createGain();
  const level =
    ((delay ? 0.35 : 1) * strength(kind)) / Math.sqrt(1 + voices.size);
  const attack = kind === "paper" || kind === "flight" ? 0.005 : 0.001;
  channel.gain.setValueAtTime(0, start);
  channel.gain.linearRampToValueAtTime(
    level,
    start + Math.min(attack, duration * 0.2),
  );
  channel.gain.setValueAtTime(level, end - Math.min(0.028, duration * 0.22));
  channel.gain.linearRampToValueAtTime(0, end);
  voice.connect(channel);
  const stereo =
    pan && ctx.createStereoPanner ? ctx.createStereoPanner() : null;
  if (stereo) {
    const position = Math.max(-0.46, Math.min(0.46, pan));
    stereo.pan.setValueAtTime(position, start);
    if (kind === "flight") stereo.pan.linearRampToValueAtTime(-position, end);
    channel.connect(stereo).connect(bus);
  } else channel.connect(bus);
  voices.add(voice);
  voice.onended = () => {
    voices.delete(voice);
    voice.disconnect();
    channel.disconnect();
    stereo?.disconnect();
  };
  voice.start(start);
  return true;
}
function stop() {
  enabled = false;
  for (const player of media.values()) player.pause();
  for (const voice of voices) voice.stop();
  voices.clear();
  played.clear();
  last = 0;
}
async function playNative(kind: Effect) {
  const player = element(kind);
  if (ctx && bus && !routed.has(player)) {
    try {
      const source = ctx.createMediaElementSource(player);
      const channel = ctx.createGain();
      channel.gain.value = strength(kind);
      source.connect(channel).connect(bus);
      routed.set(player, source);
    } catch {
      /* Fall back to the device's media volume. */
    }
  }
  try {
    player.volume = routed.has(player) ? 1 : gain * strength(kind);
  } catch {
    /* system-controlled media volume */
  }
  player.currentTime = 0;
  return player.play();
}
export function sound(kind: Effect = "wood", pan = 0) {
  if (!enabled || document.hidden) return;
  const now = performance.now();
  const interval = spacing[kind] ?? 95;
  const ambient = kind === "hover" || kind === "pencil" || kind === "rail";
  if (now - last < (ambient ? 160 : 70)) return;
  if (now - (played.get(kind) ?? -2000) < interval) return;
  let active = voices.size;
  for (const player of media.values()) if (!player.paused) active++;
  if (active >= (ambient ? 1 : 3)) return;
  played.set(kind, now);
  last = now;
  if (playBuffer(kind, pan)) {
    // Two axles passing a rail joint, scheduled on the same audio clock.
    if (kind === "rail") playBuffer("rail", pan + 0.06, 0.084);
    return;
  }
  void playNative(kind).catch((error) => {
    if (enabled && error.name !== "AbortError" && !playBuffer(kind, pan))
      window.dispatchEvent(new Event("hari:audio-blocked"));
  });
}

export function SoundSwitch() {
  const [on, setOn] = useState(false),
    [level, setLevel] = useState(defaultLevel),
    [panel, show] = useState(false),
    [error, fail] = useState(false);
  const timer = useRef(0),
    feedback = useRef(0),
    attempt = useRef(0);
  function reveal() {
    show(true);
    clearTimeout(timer.current);
    timer.current = window.setTimeout(() => show(false), 7000);
  }
  function volume(n: number) {
    setLevel(n);
    gain = outputLevel(n);
    if (ctx && bus) bus.gain.setTargetAtTime(gain, ctx.currentTime, 0.012);
    for (const [kind, player] of media) {
      try {
        player.volume = routed.has(player) ? 1 : gain * strength(kind);
      } catch {
        /* system-controlled media volume */
      }
    }
    try {
      localStorage.hariVolume = String(n);
    } catch {}
  }
  function blocked() {
    attempt.current++;
    stop();
    setOn(false);
    fail(true);
    reveal();
  }
  async function preview() {
    const id = ++attempt.current;
    clearTimeout(feedback.current);
    stop();
    fail(false);
    reveal();
    volume(level);
    try {
      prepare();
      if (!playBuffer("preview")) await playNative("preview");
    } catch {
      if (id !== attempt.current) return;
      prepare();
      // Allow the bundled buffer to finish decoding if native media is blocked.
      for (
        let i = 0;
        i < 20 && id === attempt.current && ctx && !buffers.has("preview");
        i++
      )
        await new Promise((resolve) => setTimeout(resolve, 50));
      if (id !== attempt.current) return;
      if (!playBuffer("preview")) {
        blocked();
        return;
      }
    }
    if (id !== attempt.current) return;
    enabled = true;
    setOn(true);
    last = performance.now();
  }
  function change() {
    if (!enabled) {
      void preview();
      return;
    }
    attempt.current++;
    clearTimeout(feedback.current);
    stop();
    setOn(false);
    show(false);
  }
  useEffect(() => {
    try {
      const v = Number(localStorage.hariVolume);
      if (v >= 1 && v <= 100) setLevel(v);
    } catch {}
    window.addEventListener("hari:audio-blocked", blocked);
    return () => {
      attempt.current++;
      clearTimeout(timer.current);
      clearTimeout(feedback.current);
      stop();
      window.removeEventListener("hari:audio-blocked", blocked);
      void ctx?.close();
      ctx = undefined;
      bus = undefined;
      routed.clear();
      media.clear();
      buffers.clear();
    };
  }, []);
  useEffect(() => {
    if (!on) return;
    let lastScroll = -Infinity;
    function scrolling() {
      lastScroll = performance.now();
    }
    function over(e: PointerEvent) {
      if (e.pointerType !== "mouse" || performance.now() - lastScroll < 130)
        return;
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
        (e.clientX / innerWidth - 0.5) * 0.48,
      );
    }
    function click(e: MouseEvent) {
      const target = (e.target as Element).closest("button,a");
      if (!target || target.closest(".mixer") || performance.now() - last < 65)
        return;
      sound(
        target.closest(".experiment") || target.matches(".theme")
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
    function resume() {
      if (document.hidden) {
        clearTimeout(feedback.current);
        for (const voice of voices) voice.stop();
        voices.clear();
        for (const player of media.values()) player.pause();
        return;
      }
      if (!document.hidden && ctx && ctx.state !== "running")
        void ctx.resume().catch(() => {});
    }
    document.addEventListener("keydown", resume);
    document.addEventListener("touchend", resume, { passive: true });
    document.addEventListener("visibilitychange", resume);
    window.addEventListener("pageshow", resume);
    window.addEventListener("scroll", scrolling, { passive: true });
    document.addEventListener("pointerover", over, { passive: true });
    document.addEventListener("pointerdown", unlock, { passive: true });
    document.addEventListener("click", click);
    return () => {
      document.removeEventListener("keydown", resume);
      document.removeEventListener("touchend", resume);
      document.removeEventListener("visibilitychange", resume);
      window.removeEventListener("pageshow", resume);
      window.removeEventListener("scroll", scrolling);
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
            Playback blocked. Allow sound for this site and try again.
          </span>
        ) : (
          on && (
            <div className="level" onPointerMove={reveal}>
              <label>
                Volume{" "}
                <input
                  type="range"
                  min="1"
                  max="100"
                  value={level}
                  onChange={(e) => {
                    reveal();
                    volume(+e.target.value);
                    clearTimeout(feedback.current);
                    feedback.current = window.setTimeout(
                      () => sound("wood"),
                      145,
                    );
                  }}
                />
                {level}%
              </label>
              <button type="button" onClick={preview}>
                Replay sound
              </button>
            </div>
          )
        ))}
    </div>
  );
}
