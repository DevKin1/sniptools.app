import { useState } from "react";
import { PlusIcon, TrashIcon, CopyIcon, CheckIcon } from "@phosphor-icons/react";

// Shared textured button style (grain + gradient + glow + press effect)
const textured =
  "inline-flex items-center justify-center gap-2 text-white border border-white/15 " +
  "[background-image:url('data:image/svg+xml,%3Csvg%20xmlns=%27http://www.w3.org/2000/svg%27%20width=%27120%27%20height=%27120%27%3E%3Cfilter%20id=%27n%27%3E%3CfeTurbulence%20type=%27fractalNoise%27%20baseFrequency=%27.85%27%20numOctaves=%273%27/%3E%3C/filter%3E%3Crect%20width=%27100%25%27%20height=%27100%25%27%20filter=%27url(%23n)%27%20opacity=%27.22%27/%3E%3C/svg%3E'),linear-gradient(180deg,#b0907c_0%,#9f7e69_50%,#7d5f4d_100%)] " +
  "[background-blend-mode:overlay,normal] " +
  "shadow-[inset_0_1px_0_rgba(255,255,255,0.3),0_0_16px_rgba(159,126,105,0.45)] " +
  "transition-[transform,box-shadow,filter] duration-75 hover:brightness-110 " +
  "active:translate-y-px active:shadow-[inset_0_2px_8px_rgba(0,0,0,0.4),0_0_8px_rgba(159,126,105,0.3)] " +
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9F7E69]";

const TABS = ["Gradient", "Texture", "Effects"];
const TYPES = ["linear", "radial", "conic"];
const TEXTURES = { none: null, grain: "fractalNoise", grit: "turbulence" };
const BLENDS = ["overlay", "soft-light", "multiply", "screen"];
const PREVIEWS = ["button", "card", "surface"];
let nextId = 3;

const rgba = (hex, a) => {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`;
};

function buildStyle(s) {
  const list = [...s.stops].sort((a, b) => a.pos - b.pos).map((t) => `${t.color} ${t.pos}%`).join(", ");
  const gradient =
    s.type === "linear" ? `linear-gradient(${s.angle}deg, ${list})`
    : s.type === "radial" ? `radial-gradient(circle at ${s.x}% ${s.y}%, ${list})`
    : `conic-gradient(from ${s.angle}deg at ${s.x}% ${s.y}%, ${list})`;

  let noise = null;
  if (TEXTURES[s.texture]) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="140" height="140"><filter id="n"><feTurbulence type="${TEXTURES[s.texture]}" baseFrequency="${s.freq / 100}" numOctaves="3" stitchTiles="stitch"/></filter><rect width="100%" height="100%" filter="url(#n)" opacity="${s.grain / 100}"/></svg>`;
    noise = `url('data:image/svg+xml,${encodeURIComponent(svg)}')`;
  }

  const glowColor = s.stops[0]?.color || "#9f7e69";
  const shadows = [
    s.highlight && "inset 0 1px 0 rgba(255,255,255,0.3)",
    s.glow > 0 && `0 0 ${s.glow}px ${rgba(glowColor, 0.45)}`,
    s.depth > 0 && `0 ${Math.round(s.depth / 2)}px ${s.depth}px rgba(0,0,0,0.25)`,
  ].filter(Boolean);
  const pressed = [`inset 0 2px 8px rgba(0,0,0,0.4)`, s.glow > 0 && `0 0 ${Math.round(s.glow / 2)}px ${rgba(glowColor, 0.3)}`].filter(Boolean);

  return {
    backgroundImage: noise ? `${noise}, ${gradient}` : gradient,
    backgroundBlendMode: noise ? `${s.blend}, normal` : undefined,
    borderRadius: `${s.radius}px`,
    boxShadow: shadows.join(", ") || undefined,
    border: s.border ? "1px solid rgba(255,255,255,0.15)" : undefined,
    pressedShadow: pressed.join(", "),
  };
}

const tw = (v) => v.replace(/, /g, ",").replace(/ /g, "_");

function exportCode(st, press) {
  const css = [
    `background-image: ${st.backgroundImage};`,
    st.backgroundBlendMode && `background-blend-mode: ${st.backgroundBlendMode};`,
    `border-radius: ${st.borderRadius};`,
    st.border && `border: ${st.border};`,
    st.boxShadow && `box-shadow: ${st.boxShadow};`,
    press && `transition: transform .08s, box-shadow .08s;\n}\n.my-style:active {\n  transform: translateY(1px);\n  box-shadow: ${st.pressedShadow};`,
  ].filter(Boolean).map((l) => "  " + l).join("\n");

  const classes = [
    `[background-image:${tw(st.backgroundImage)}]`,
    st.backgroundBlendMode && `[background-blend-mode:${tw(st.backgroundBlendMode)}]`,
    `rounded-[${st.borderRadius}]`,
    st.border && "border border-white/15",
    st.boxShadow && `shadow-[${tw(st.boxShadow)}]`,
    press && `transition-[transform,box-shadow] duration-75 active:translate-y-px active:shadow-[${tw(st.pressedShadow)}]`,
  ].filter(Boolean).join(" ");

  return { css: `.my-style {\n${css}\n}`, tailwind: classes };
}

function Slider({ label, value, onChange, max, unit = "" }) {
  return (
    <label className="block text-sm">
      <span className="flex justify-between font-medium">
        {label}
        <span className="text-neutral-500">{value}{unit}</span>
      </span>
      <input type="range" min="0" max={max} value={value} onChange={(e) => onChange(Number(e.target.value))} className="mt-2 w-full accent-[#9F7E69]" />
    </label>
  );
}

function Toggle({ label, checked, onChange }) {
  return (
    <label className="flex cursor-pointer items-center justify-between text-sm font-medium">
      {label}
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="h-4 w-4 accent-[#9F7E69]" />
    </label>
  );
}

function Segmented({ label, options, value, onChange, cols = "grid-cols-3" }) {
  return (
    <div role="radiogroup" aria-label={label} className={`grid gap-2 ${cols}`}>
      {options.map((o) => (
        <button key={o} type="button" role="radio" aria-checked={value === o} onClick={() => onChange(o)}
          className={`rounded-sm px-2 py-2 text-sm font-medium capitalize ${value === o ? textured : "border border-neutral-300 text-neutral-700 hover:bg-neutral-50"}`}>
          {o}
        </button>
      ))}
    </div>
  );
}

export default function StyleGenerator() {
  const [tab, setTab] = useState("Gradient");
  const [preview, setPreview] = useState("button");
  const [copied, setCopied] = useState("");
  const [s, setS] = useState({
    type: "linear", angle: 180, x: 50, y: 50,
    stops: [{ id: 1, color: "#b0907c", pos: 0 }, { id: 2, color: "#7d5f4d", pos: 100 }],
    texture: "grain", grain: 22, freq: 85, blend: "overlay",
    radius: 10, glow: 16, depth: 0, highlight: true, border: true, press: true,
  });
  const set = (patch) => setS((p) => ({ ...p, ...patch }));
  const setStop = (id, patch) => set({ stops: s.stops.map((t) => (t.id === id ? { ...t, ...patch } : t)) });

  const style = buildStyle(s);
  const { pressedShadow, ...previewStyle } = style;
  const { css, tailwind } = exportCode(style, s.press);

  const copy = async (key, text) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(key);
      setTimeout(() => setCopied(""), 1500);
    } catch { /* clipboard blocked */ }
  };

  return (
    <div className="font-inter px-4 pb-16">
      <h1 className="mt-8 text-center text-2xl font-medium sm:text-3xl">SnipTools Style Generator</h1>
      <p className="mx-auto mt-3 max-w-md text-center text-sm text-neutral-600 sm:text-base">
        Mix gradients, textures, and effects visually, then copy clean CSS or Tailwind that’s ready to ship.
      </p>

      <div className="mx-auto mt-6 grid w-full max-w-5xl gap-6 sm:mt-9 lg:grid-cols-2 lg:gap-10">
        {/* Live preview */}
        <div className="sticky top-0 z-10 -mx-4 bg-white px-4 pb-3 pt-2 lg:top-6 lg:mx-0 lg:self-start lg:bg-transparent lg:p-0">
          <div className="flex h-44 items-center justify-center rounded-lg border border-neutral-200 bg-neutral-50 p-4 sm:h-72 sm:p-6 lg:h-96">
            {preview === "button" && (
              <button type="button" style={previewStyle}
                className={`px-6 py-2.5 text-sm font-medium text-white sm:px-8 sm:py-3 sm:text-base ${s.press ? "transition-[transform,box-shadow] duration-75 active:translate-y-px" : ""}`}
                onMouseDown={(e) => s.press && (e.currentTarget.style.boxShadow = pressedShadow)}
                onMouseUp={(e) => (e.currentTarget.style.boxShadow = style.boxShadow || "")}
                onMouseLeave={(e) => (e.currentTarget.style.boxShadow = style.boxShadow || "")}>
                Click me
              </button>
            )}
            {preview === "card" && (
              <div style={previewStyle} className="w-full max-w-xs p-4 text-white sm:p-6">
                <p className="text-base font-medium sm:text-lg">Card title</p>
                <p className="mt-1 text-xs opacity-80 sm:mt-2 sm:text-sm">See how your style looks on a larger surface.</p>
              </div>
            )}
            {preview === "surface" && <div style={previewStyle} className="h-full w-full" />}
          </div>
          <div className="mt-3"><Segmented label="Preview" options={PREVIEWS} value={preview} onChange={setPreview} /></div>
        </div>

        {/* Controls */}
        <div className="space-y-6">
          <div role="tablist" className="flex gap-6 border-b border-neutral-200">
            {TABS.map((t) => (
              <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)}
                className={`-mb-px flex-1 border-b-2 pb-2 sm:flex-none text-sm font-medium ${tab === t ? "border-[#9F7E69] text-[#9F7E69]" : "border-transparent text-neutral-500 hover:text-neutral-800"}`}>
                {t}
              </button>
            ))}
          </div>

          {tab === "Gradient" && (
            <>
              <Segmented label="Gradient type" options={TYPES} value={s.type} onChange={(type) => set({ type })} />
              {s.type !== "radial" && <Slider label="Angle" value={s.angle} onChange={(angle) => set({ angle })} max={360} unit="°" />}
              {s.type !== "linear" && (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <Slider label="Position X" value={s.x} onChange={(x) => set({ x })} max={100} unit="%" />
                  <Slider label="Position Y" value={s.y} onChange={(y) => set({ y })} max={100} unit="%" />
                </div>
              )}
              <div>
                <p className="text-sm font-medium">Color stops</p>
                <ul className="mt-2 divide-y divide-neutral-200 border-y border-neutral-200">
                  {s.stops.map((t) => (
                    <li key={t.id} className="flex items-center gap-2 py-3 sm:gap-3">
                      <input type="color" value={t.color} onChange={(e) => setStop(t.id, { color: e.target.value })} aria-label="Stop color"
                        className="h-9 w-9 shrink-0 cursor-pointer rounded-sm border border-neutral-300 bg-white p-0.5" />
                      <input type="range" min="0" max="100" value={t.pos} onChange={(e) => setStop(t.id, { pos: Number(e.target.value) })}
                        aria-label="Stop position" className="w-full accent-[#9F7E69]" />
                      <span className="w-10 shrink-0 text-right text-sm text-neutral-500">{t.pos}%</span>
                      <button type="button" onClick={() => set({ stops: s.stops.filter((x) => x.id !== t.id) })} disabled={s.stops.length <= 2}
                        aria-label="Remove stop" className="shrink-0 rounded-sm p-1.5 text-neutral-500 hover:bg-neutral-100 hover:text-red-600 disabled:opacity-30">
                        <TrashIcon size={18} />
                      </button>
                    </li>
                  ))}
                </ul>
                <button type="button" onClick={() => set({ stops: [...s.stops, { id: nextId++, color: "#ffffff", pos: 50 }] })}
                  className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-[#9F7E69] hover:underline">
                  <PlusIcon size={16} aria-hidden="true" /> Add color stop
                </button>
              </div>
            </>
          )}

          {tab === "Texture" && (
            <>
              <Segmented label="Texture" options={Object.keys(TEXTURES)} value={s.texture} onChange={(texture) => set({ texture })} />
              {s.texture !== "none" && (
                <>
                  <Slider label="Intensity" value={s.grain} onChange={(grain) => set({ grain })} max={60} unit="%" />
                  <Slider label="Fineness" value={s.freq} onChange={(freq) => set({ freq: Math.max(10, freq) })} max={150} />
                  <div>
                    <p className="mb-2 text-sm font-medium">Blend mode</p>
                    <Segmented label="Blend mode" options={BLENDS} cols="grid-cols-2 sm:grid-cols-4" value={s.blend} onChange={(blend) => set({ blend })} />
                  </div>
                </>
              )}
            </>
          )}

          {tab === "Effects" && (
            <>
              <Slider label="Corner radius" value={s.radius} onChange={(radius) => set({ radius })} max={48} unit="px" />
              <Slider label="Glow" value={s.glow} onChange={(glow) => set({ glow })} max={60} unit="px" />
              <Slider label="Drop shadow" value={s.depth} onChange={(depth) => set({ depth })} max={40} unit="px" />
              <Toggle label="Top highlight" checked={s.highlight} onChange={(highlight) => set({ highlight })} />
              <Toggle label="Subtle border" checked={s.border} onChange={(border) => set({ border })} />
              <Toggle label="Press effect on click" checked={s.press} onChange={(press) => set({ press })} />
            </>
          )}

          {/* Export */}
          {[{ key: "css", label: "CSS", text: css }, { key: "tw", label: "Tailwind", text: tailwind }].map(({ key, label, text }) => (
            <div key={key}>
              <p className="text-sm font-medium">{label}</p>
              <pre className="mt-2 max-h-48 overflow-auto whitespace-pre-wrap break-all rounded-sm bg-neutral-100 p-3 text-xs text-neutral-800"><code>{text}</code></pre>
              <button type="button" onClick={() => copy(key, text)} className={`${textured} mt-2 w-full rounded-sm px-6 py-2.5 text-sm font-medium sm:w-auto`}>
                {copied === key ? <CheckIcon size={16} /> : <CopyIcon size={16} />}
                {copied === key ? "Copied" : `Copy ${label}`}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}