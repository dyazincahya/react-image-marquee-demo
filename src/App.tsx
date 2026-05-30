import { type CSSProperties, useMemo, useState } from "react";
import { ImageMarquee } from "react-image-marquee";
import "react-image-marquee/styles.css";

type Direction = "left" | "right";
type BackgroundRemovalMode = "canvas" | "blend";
type BackgroundRemovalAlgorithm = "color-to-alpha" | "chroma-key";

type MarqueeSettings = {
  src: string;
  alt: string;
  height: string;
  speed: number;
  duration: string;
  direction: Direction;
  pauseOnHover: boolean;
  repeat: number;
  gap: string;
  padding: string;
  backgroundColor: string;
  fade: boolean;
  fadeColor: string;
  fadeWidth: string;
  removeImageBackground: boolean;
  backgroundRemovalMode: BackgroundRemovalMode;
  imageBackgroundRemovalAlgorithm: BackgroundRemovalAlgorithm;
  imageBackgroundColor: string;
  imageBackgroundTolerance: number;
  imageBackgroundSoftness: number;
  imageBlendMode: CSSProperties["mixBlendMode"];
  className: string;
  wrapperClassName: string;
  trackClassName: string;
  imageClassName: string;
  style: string;
  wrapperStyle: string;
  trackStyle: string;
  imageStyle: string;
  imageProps: string;
  children: string;
};

const defaultSettings: MarqueeSettings = {
  src: "/sample.png",
  alt: "Logo list",
  height: "220",
  speed: 47,
  duration: "",
  direction: "left",
  pauseOnHover: true,
  repeat: 2,
  gap: "0",
  padding: "20px 0",
  backgroundColor: "transparent",
  fade: false,
  fadeColor: "#f2f4ff",
  fadeWidth: "min(10vw, 120px)",
  removeImageBackground: true,
  backgroundRemovalMode: "canvas",
  imageBackgroundRemovalAlgorithm: "color-to-alpha",
  imageBackgroundColor: "#ffffff",
  imageBackgroundTolerance: 18,
  imageBackgroundSoftness: 20,
  imageBlendMode: "multiply",
  className: "",
  wrapperClassName: "",
  trackClassName: "",
  imageClassName: "",
  style: "{}",
  wrapperStyle: "{}",
  trackStyle: "{}",
  imageStyle: "{}",
  imageProps: "{}",
  children: "",
};

const toNumberOrString = (value: string) => {
  const trimmed = value.trim();
  const numericValue = Number(trimmed);

  if (trimmed !== "" && Number.isFinite(numericValue)) {
    return numericValue;
  }

  return trimmed;
};

const toOptionalString = (value: string) => value.trim() || undefined;

const parseObject = <T extends object>(value: string, fallback: T) => {
  try {
    const parsed = JSON.parse(value) as unknown;
    return parsed && typeof parsed === "object" && !Array.isArray(parsed)
      ? (parsed as T)
      : fallback;
  } catch {
    return fallback;
  }
};

const inputClass =
  "min-h-8 w-full rounded-lg border border-white/10 bg-slate-950/45 px-2.5 text-xs text-slate-100 outline-none transition placeholder:text-slate-500 focus:border-violet-400/60 focus:ring-2 focus:ring-violet-500/10";
const labelClass = "grid gap-1 text-xs font-semibold text-slate-200";
const rangeClass = "h-1.5 w-full accent-violet-400";

function App() {
  const [settings, setSettings] = useState<MarqueeSettings>(defaultSettings);

  const durationValue = settings.duration.trim()
    ? Number(settings.duration)
    : undefined;
  const style = parseObject<CSSProperties>(settings.style, {});
  const wrapperStyle = parseObject<CSSProperties>(settings.wrapperStyle, {});
  const trackStyle = parseObject<CSSProperties>(settings.trackStyle, {});
  const imageStyle = parseObject<CSSProperties>(settings.imageStyle, {});
  const imageProps = parseObject<Record<string, unknown>>(
    settings.imageProps,
    {},
  );

  const codePreview = useMemo(() => {
    const props = [
      `src="${settings.src}"`,
      `alt="${settings.alt}"`,
      `height={${JSON.stringify(toNumberOrString(settings.height))}}`,
      `speed={${settings.speed}}`,
      settings.duration.trim() ? `duration={${settings.duration}}` : null,
      `direction="${settings.direction}"`,
      `pauseOnHover={${settings.pauseOnHover}}`,
      `repeat={${settings.repeat}}`,
      `gap={${JSON.stringify(toNumberOrString(settings.gap))}}`,
      `padding="${settings.padding}"`,
      `backgroundColor="${settings.backgroundColor}"`,
      `fade={${settings.fade}}`,
      `fadeColor="${settings.fadeColor}"`,
      `fadeWidth={${JSON.stringify(toNumberOrString(settings.fadeWidth))}}`,
      `removeImageBackground={${settings.removeImageBackground}}`,
      `backgroundRemovalMode="${settings.backgroundRemovalMode}"`,
      `imageBackgroundRemovalAlgorithm="${settings.imageBackgroundRemovalAlgorithm}"`,
      `imageBackgroundColor="${settings.imageBackgroundColor}"`,
      `imageBackgroundTolerance={${settings.imageBackgroundTolerance}}`,
      `imageBackgroundSoftness={${settings.imageBackgroundSoftness}}`,
      `imageBlendMode="${settings.imageBlendMode}"`,
      settings.className ? `className="${settings.className}"` : null,
      settings.wrapperClassName
        ? `wrapperClassName="${settings.wrapperClassName}"`
        : null,
      settings.trackClassName
        ? `trackClassName="${settings.trackClassName}"`
        : null,
      settings.imageClassName
        ? `imageClassName="${settings.imageClassName}"`
        : null,
      settings.style !== "{}" ? `style={${settings.style}}` : null,
      settings.wrapperStyle !== "{}"
        ? `wrapperStyle={${settings.wrapperStyle}}`
        : null,
      settings.trackStyle !== "{}"
        ? `trackStyle={${settings.trackStyle}}`
        : null,
      settings.imageStyle !== "{}"
        ? `imageStyle={${settings.imageStyle}}`
        : null,
      settings.imageProps !== "{}"
        ? `imageProps={${settings.imageProps}}`
        : null,
    ].filter(Boolean);

    const children = settings.children.trim()
      ? `\n  <h2>${settings.children}</h2>\n`
      : "";

    return `<ImageMarquee\n  ${props.join("\n  ")}\n>${children}</ImageMarquee>`;
  }, [settings]);

  const updateSetting = <Key extends keyof MarqueeSettings>(
    key: Key,
    value: MarqueeSettings[Key],
  ) => {
    setSettings((current) => ({ ...current, [key]: value }));
  };

  return (
    <main className="mx-auto min-h-dvh w-[min(1500px,calc(100%-24px))] py-3 text-slate-200 lg:py-4">
      <header className="mb-3 flex flex-col gap-3 rounded-xl border border-white/10 bg-slate-900/75 p-4 shadow-xl shadow-slate-950/25 backdrop-blur xl:flex-row xl:items-end xl:justify-between">
        <div>
          <p className="mb-1 text-xs font-black uppercase tracking-[0.18em] text-violet-300">
            React Image Marquee Playground
          </p>
          <h1 className="text-2xl font-black tracking-tight text-white md:text-3xl">
            Interactive marquee demo
          </h1>
          <p className="mt-1 max-w-2xl text-xs text-slate-400 md:text-sm">
            Every documented prop is exposed, grouped, and connected to the live
            preview.
          </p>
        </div>

        <button
          className="h-9 rounded-full border border-white/10 bg-white/5 px-3 text-xs font-bold text-white transition hover:border-violet-300/50 hover:bg-violet-500/15"
          type="button"
          onClick={() => setSettings(defaultSettings)}
        >
          Reset defaults
        </button>
      </header>

      <section className="grid gap-3 xl:grid-cols-[390px_minmax(0,1fr)]">
        <aside className="grid max-h-none gap-2.5 rounded-xl border border-white/10 bg-slate-900/75 p-3 shadow-xl shadow-slate-950/25 backdrop-blur xl:sticky xl:top-3 xl:max-h-[calc(100dvh-24px)] xl:overflow-auto">
          <div className="rounded-lg bg-white/[0.03] p-2.5">
            <h2 className="text-lg font-black text-white">Properties</h2>
            <p className="mt-1 text-xs text-slate-400">
              All props from the README are available here.
            </p>
          </div>

          <details
            className="group rounded-xl border border-white/10 bg-slate-800/70 p-2.5"
            open
          >
            <summary className="cursor-pointer text-xs font-black text-white">
              Content
            </summary>
            <div className="mt-2 grid gap-2.5">
              <label className={labelClass}>
                src
                <input
                  className={inputClass}
                  value={settings.src}
                  onChange={(event) =>
                    updateSetting("src", event.currentTarget.value)
                  }
                />
              </label>
              <label className={labelClass}>
                alt
                <input
                  className={inputClass}
                  value={settings.alt}
                  onChange={(event) =>
                    updateSetting("alt", event.currentTarget.value)
                  }
                />
              </label>
              <label className={labelClass}>
                children
                <input
                  className={inputClass}
                  value={settings.children}
                  onChange={(event) =>
                    updateSetting("children", event.currentTarget.value)
                  }
                  placeholder="Optional heading above marquee"
                />
              </label>
            </div>
          </details>

          <details
            className="group rounded-xl border border-white/10 bg-slate-800/70 p-2.5"
            open
          >
            <summary className="cursor-pointer text-xs font-black text-white">
              Motion & sizing
            </summary>
            <div className="mt-2 grid gap-2.5 sm:grid-cols-2 xl:grid-cols-1">
              <label className={labelClass}>
                height
                <input
                  className={inputClass}
                  value={settings.height}
                  onChange={(event) =>
                    updateSetting("height", event.currentTarget.value)
                  }
                  placeholder="220 or clamp(120px, 18vw, 260px)"
                />
              </label>
              <label className={labelClass}>
                duration
                <input
                  className={inputClass}
                  type="number"
                  value={settings.duration}
                  onChange={(event) =>
                    updateSetting("duration", event.currentTarget.value)
                  }
                  placeholder="Optional alias for speed"
                />
              </label>
              <label className="grid gap-1.5 text-xs font-semibold text-slate-200 sm:col-span-2 xl:col-span-1">
                <span className="flex justify-between">
                  speed{" "}
                  <strong className="text-violet-300">{settings.speed}s</strong>
                </span>
                <input
                  className={rangeClass}
                  type="range"
                  min="10"
                  max="120"
                  step="1"
                  value={settings.speed}
                  onChange={(event) =>
                    updateSetting("speed", event.currentTarget.valueAsNumber)
                  }
                />
              </label>
              <label className={labelClass}>
                direction
                <select
                  className={inputClass}
                  value={settings.direction}
                  onChange={(event) =>
                    updateSetting(
                      "direction",
                      event.currentTarget.value as Direction,
                    )
                  }
                >
                  <option value="left">left</option>
                  <option value="right">right</option>
                </select>
              </label>
              <label className="flex items-center justify-between gap-2 rounded-lg bg-white/[0.03] p-2.5 text-xs font-bold text-slate-200">
                pauseOnHover
                <input
                  className="size-4 accent-violet-400"
                  type="checkbox"
                  checked={settings.pauseOnHover}
                  onChange={(event) =>
                    updateSetting("pauseOnHover", event.currentTarget.checked)
                  }
                />
              </label>
              <label className="grid gap-1.5 text-xs font-semibold text-slate-200 sm:col-span-2 xl:col-span-1">
                <span className="flex justify-between">
                  repeat{" "}
                  <strong className="text-violet-300">{settings.repeat}</strong>
                </span>
                <input
                  className={rangeClass}
                  type="range"
                  min="2"
                  max="8"
                  step="1"
                  value={settings.repeat}
                  onChange={(event) =>
                    updateSetting("repeat", event.currentTarget.valueAsNumber)
                  }
                />
              </label>
            </div>
          </details>

          <details
            className="group rounded-xl border border-white/10 bg-slate-800/70 p-2.5"
            open
          >
            <summary className="cursor-pointer text-xs font-black text-white">
              Layout & fade
            </summary>
            <div className="mt-2 grid gap-2.5 sm:grid-cols-2 xl:grid-cols-1">
              <label className={labelClass}>
                gap
                <input
                  className={inputClass}
                  value={settings.gap}
                  onChange={(event) =>
                    updateSetting("gap", event.currentTarget.value)
                  }
                />
              </label>
              <label className={labelClass}>
                padding
                <input
                  className={inputClass}
                  value={settings.padding}
                  onChange={(event) =>
                    updateSetting("padding", event.currentTarget.value)
                  }
                />
              </label>
              <label className={labelClass}>
                backgroundColor
                <input
                  className={inputClass}
                  value={settings.backgroundColor}
                  onChange={(event) =>
                    updateSetting("backgroundColor", event.currentTarget.value)
                  }
                />
              </label>
              <label className="flex items-center justify-between gap-2 rounded-lg bg-white/[0.03] p-2.5 text-xs font-bold text-slate-200">
                fade
                <input
                  className="size-4 accent-violet-400"
                  type="checkbox"
                  checked={settings.fade}
                  onChange={(event) =>
                    updateSetting("fade", event.currentTarget.checked)
                  }
                />
              </label>
              <label className={labelClass}>
                fadeColor
                <input
                  className={inputClass}
                  value={settings.fadeColor}
                  onChange={(event) =>
                    updateSetting("fadeColor", event.currentTarget.value)
                  }
                />
              </label>
              <label className={labelClass}>
                fadeWidth
                <input
                  className={inputClass}
                  value={settings.fadeWidth}
                  onChange={(event) =>
                    updateSetting("fadeWidth", event.currentTarget.value)
                  }
                />
              </label>
            </div>
          </details>

          <details className="group rounded-xl border border-white/10 bg-slate-800/70 p-2.5">
            <summary className="cursor-pointer text-xs font-black text-white">
              Background removal
            </summary>
            <div className="mt-2 grid gap-2.5 sm:grid-cols-2 xl:grid-cols-1">
              <label className="flex items-center justify-between gap-2 rounded-lg bg-white/[0.03] p-2.5 text-xs font-bold text-slate-200 sm:col-span-2 xl:col-span-1">
                removeImageBackground
                <input
                  className="size-4 accent-violet-400"
                  type="checkbox"
                  checked={settings.removeImageBackground}
                  onChange={(event) =>
                    updateSetting(
                      "removeImageBackground",
                      event.currentTarget.checked,
                    )
                  }
                />
              </label>
              <label className={labelClass}>
                backgroundRemovalMode
                <select
                  className={inputClass}
                  value={settings.backgroundRemovalMode}
                  onChange={(event) =>
                    updateSetting(
                      "backgroundRemovalMode",
                      event.currentTarget.value as BackgroundRemovalMode,
                    )
                  }
                >
                  <option value="canvas">canvas</option>
                  <option value="blend">blend</option>
                </select>
              </label>
              <label className={labelClass}>
                imageBackgroundRemovalAlgorithm
                <select
                  className={inputClass}
                  value={settings.imageBackgroundRemovalAlgorithm}
                  onChange={(event) =>
                    updateSetting(
                      "imageBackgroundRemovalAlgorithm",
                      event.currentTarget.value as BackgroundRemovalAlgorithm,
                    )
                  }
                >
                  <option value="color-to-alpha">color-to-alpha</option>
                  <option value="chroma-key">chroma-key</option>
                </select>
              </label>
              <label className={labelClass}>
                imageBackgroundColor
                <input
                  className={inputClass}
                  value={settings.imageBackgroundColor}
                  onChange={(event) =>
                    updateSetting(
                      "imageBackgroundColor",
                      event.currentTarget.value,
                    )
                  }
                />
              </label>
              <label className={labelClass}>
                imageBlendMode
                <input
                  className={inputClass}
                  value={String(settings.imageBlendMode ?? "")}
                  onChange={(event) =>
                    updateSetting(
                      "imageBlendMode",
                      event.currentTarget
                        .value as CSSProperties["mixBlendMode"],
                    )
                  }
                />
              </label>
              <label className="grid gap-1.5 text-xs font-semibold text-slate-200 sm:col-span-2 xl:col-span-1">
                <span className="flex justify-between">
                  imageBackgroundTolerance{" "}
                  <strong className="text-violet-300">
                    {settings.imageBackgroundTolerance}
                  </strong>
                </span>
                <input
                  className={rangeClass}
                  type="range"
                  min="0"
                  max="120"
                  value={settings.imageBackgroundTolerance}
                  onChange={(event) =>
                    updateSetting(
                      "imageBackgroundTolerance",
                      event.currentTarget.valueAsNumber,
                    )
                  }
                />
              </label>
              <label className="grid gap-1.5 text-xs font-semibold text-slate-200 sm:col-span-2 xl:col-span-1">
                <span className="flex justify-between">
                  imageBackgroundSoftness{" "}
                  <strong className="text-violet-300">
                    {settings.imageBackgroundSoftness}
                  </strong>
                </span>
                <input
                  className={rangeClass}
                  type="range"
                  min="0"
                  max="80"
                  value={settings.imageBackgroundSoftness}
                  onChange={(event) =>
                    updateSetting(
                      "imageBackgroundSoftness",
                      event.currentTarget.valueAsNumber,
                    )
                  }
                />
              </label>
            </div>
          </details>

          <details className="group rounded-xl border border-white/10 bg-slate-800/70 p-2.5">
            <summary className="cursor-pointer text-xs font-black text-white">
              Classes
            </summary>
            <div className="mt-2 grid gap-2.5 sm:grid-cols-2 xl:grid-cols-1">
              {(
                [
                  "className",
                  "wrapperClassName",
                  "trackClassName",
                  "imageClassName",
                ] as const
              ).map((key) => (
                <label className={labelClass} key={key}>
                  {key}
                  <input
                    className={inputClass}
                    value={settings[key]}
                    onChange={(event) =>
                      updateSetting(key, event.currentTarget.value)
                    }
                  />
                </label>
              ))}
            </div>
          </details>

          <details className="group rounded-xl border border-white/10 bg-slate-800/70 p-2.5">
            <summary className="cursor-pointer text-xs font-black text-white">
              Styles & image props
            </summary>
            <div className="mt-2 grid gap-2.5">
              {(
                [
                  "style",
                  "wrapperStyle",
                  "trackStyle",
                  "imageStyle",
                  "imageProps",
                ] as const
              ).map((key) => (
                <label className={labelClass} key={key}>
                  {key} JSON
                  <textarea
                    className={`${inputClass} min-h-16 resize-y py-2 font-mono text-xs leading-relaxed`}
                    value={settings[key]}
                    onChange={(event) =>
                      updateSetting(key, event.currentTarget.value)
                    }
                  />
                </label>
              ))}
              <p className="rounded-lg bg-violet-500/10 p-2.5 text-xs leading-relaxed text-violet-100/80">
                ImageComponent is documented for custom renderers such as
                Next.js Image. This Vite demo uses the default &lt;img&gt;
                renderer.
              </p>
            </div>
          </details>
        </aside>

        <section className="grid gap-3 rounded-xl border border-white/10 bg-slate-900/75 p-3 shadow-xl shadow-slate-950/25 backdrop-blur">
          <div className="flex flex-col gap-2 rounded-lg bg-white/[0.03] p-2.5 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <p className="mb-1 text-xs font-black uppercase tracking-[0.18em] text-violet-300">
                Live Preview
              </p>
              <h2 className="text-xl font-black text-white">Preview canvas</h2>
            </div>

            <div className="flex flex-wrap gap-2 lg:justify-end">
              {[
                settings.direction,
                `${durationValue ?? settings.speed}s`,
                `${settings.height}px`,
                `${settings.repeat} copies`,
              ].map((metric) => (
                <span
                  className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-[11px] font-black capitalize text-white"
                  key={metric}
                >
                  {metric}
                </span>
              ))}
            </div>
          </div>

          <div className="relative overflow-hidden rounded-xl border border-dashed border-violet-300/30 bg-slate-950/40 py-4 shadow-inner shadow-slate-950/50 before:pointer-events-none before:absolute before:inset-y-0 before:left-0 before:z-10 before:w-20 before:bg-gradient-to-r before:from-slate-950/60 before:to-transparent after:pointer-events-none after:absolute after:inset-y-0 after:right-0 after:z-10 after:w-20 after:bg-gradient-to-l after:from-slate-950/60 after:to-transparent">
            <ImageMarquee
              src={settings.src || defaultSettings.src}
              alt={settings.alt || defaultSettings.alt}
              height={toNumberOrString(settings.height)}
              speed={settings.speed}
              duration={durationValue}
              direction={settings.direction}
              pauseOnHover={settings.pauseOnHover}
              repeat={settings.repeat}
              gap={toNumberOrString(settings.gap)}
              padding={settings.padding}
              backgroundColor={settings.backgroundColor}
              fade={settings.fade}
              fadeColor={settings.fadeColor}
              fadeWidth={toNumberOrString(settings.fadeWidth)}
              removeImageBackground={settings.removeImageBackground}
              backgroundRemovalMode={settings.backgroundRemovalMode}
              imageBackgroundRemovalAlgorithm={
                settings.imageBackgroundRemovalAlgorithm
              }
              imageBackgroundColor={settings.imageBackgroundColor}
              imageBackgroundTolerance={settings.imageBackgroundTolerance}
              imageBackgroundSoftness={settings.imageBackgroundSoftness}
              imageBlendMode={settings.imageBlendMode}
              className={toOptionalString(settings.className)}
              wrapperClassName={toOptionalString(settings.wrapperClassName)}
              trackClassName={toOptionalString(settings.trackClassName)}
              imageClassName={toOptionalString(settings.imageClassName)}
              style={style}
              wrapperStyle={wrapperStyle}
              trackStyle={trackStyle}
              imageStyle={imageStyle}
              imageProps={imageProps}
            >
              {settings.children.trim() ? <h2>{settings.children}</h2> : null}
            </ImageMarquee>
          </div>

          <div className="grid gap-3 border-t border-white/10 pt-3 lg:grid-cols-[220px_minmax(0,1fr)]">
            <div>
              <h3 className="text-base font-black text-white">Generated JSX</h3>
              <p className="mt-1 text-xs text-slate-400">
                Copy this configuration into your component.
              </p>
            </div>
            <pre className="max-h-[260px] overflow-auto rounded-xl border border-white/10 bg-slate-950 p-3 text-[11px] leading-relaxed text-sky-100">
              <code>{codePreview}</code>
            </pre>
          </div>
        </section>
      </section>
    </main>
  );
}

export default App;
