import {
  AbsoluteFill, Audio, Easing, Img, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig,
} from "remotion";

export const FPS = 30;
export const DUR = 30 * FPS;
export const FONT = "Arial, 'Helvetica Neue', sans-serif";
export const clamp = {
  extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.16, 1, 0.3, 1),
} as const;

export function Fade({ dur, children, style }: { dur: number; children: React.ReactNode; style?: React.CSSProperties }) {
  const f = useCurrentFrame();
  const opacity = interpolate(f, [0, 13, dur - 13, dur], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return <AbsoluteFill style={{ opacity, ...style }}>{children}</AbsoluteFill>;
}

export function Rise({ delay = 0, children, style }: { delay?: number; children: React.ReactNode; style?: React.CSSProperties }) {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div style={{ opacity: interpolate(f, [delay, delay + 0.6 * fps], [0, 1], clamp), translate: `0 ${interpolate(f, [delay, delay + 0.75 * fps], [44, 0], clamp)}px`, ...style }}>
      {children}
    </div>
  );
}

export function Eyebrow({ color, children }: { color: string; children: string }) {
  return <div style={{ color, fontSize: 25, fontWeight: 700, letterSpacing: 5, textTransform: "uppercase" }}>{children}</div>;
}

export function Browser({ src, height = 600 }: { src: string; height?: number }) {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const s = interpolate(f, [0, durationInFrames], [1, 1.06], { extrapolateRight: "clamp" });
  return (
    <div style={{ borderRadius: 20, overflow: "hidden", border: "1px solid #ffffff30", boxShadow: "0 42px 130px #000c", background: "#14141f" }}>
      <div style={{ display: "flex", gap: 9, padding: "14px 17px", background: "#1d1d2b" }}>
        {["#ff5f57", "#febc2e", "#28c840"].map((d) => <span key={d} style={{ width: 14, height: 14, borderRadius: 99, background: d }} />)}
      </div>
      <div style={{ height, overflow: "hidden" }}>
        <Img src={staticFile(src)} style={{ width: "100%", display: "block", scale: String(s) }} />
      </div>
    </div>
  );
}

/** Annotation with leader line, like the LPMAS example's callouts. */
export function Callout({ x, y, tx, ty, title, body, color, delay = 0 }: {
  x: number; y: number; tx: number; ty: number; title: string; body: string; color: string; delay?: number;
}) {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const on = interpolate(f, [delay, delay + 0.5 * fps], [0, 1], clamp);
  const pulse = 12 + 8 * Math.sin(f / 6);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on, pointerEvents: "none" }}>
      <svg style={{ position: "absolute", inset: 0 }} width="1920" height="1080">
        <circle cx={x} cy={y} r={pulse + 14} fill="none" stroke={color} strokeWidth={2.5} opacity={0.55} />
        <circle cx={x} cy={y} r={8} fill={color} />
        <path d={`M${x} ${y} L${tx} ${ty}`} stroke={color} strokeWidth={2.5} />
      </svg>
      <div style={{ position: "absolute", left: tx + 14, top: ty - 28, background: "#0d1526ee", border: `1px solid ${color}66`, borderRadius: 12, padding: "13px 18px", maxWidth: 330 }}>
        <div style={{ color, fontSize: 19, fontWeight: 800, letterSpacing: 2 }}>{title}</div>
        <div style={{ fontSize: 23, marginTop: 5, color: "#eef" }}>{body}</div>
      </div>
    </div>
  );
}

export function Phone({ img, width = 320, children }: { img: string; width?: number; children?: React.ReactNode }) {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div style={{ width, borderRadius: 50, border: "7px solid #48485c", overflow: "hidden", background: "#0a0a13", boxShadow: "0 34px 110px #000c", translate: `0 ${interpolate(f, [0, fps], [80, 0], clamp)}px` }}>
      <div style={{ width: 104, height: 23, background: "#06060d", borderRadius: 18, margin: "10px auto 4px" }} />
      <div style={{ height: width * 1.92, overflow: "hidden" }}>
        <Img src={staticFile(img)} style={{ width: "100%", display: "block" }} />
      </div>
      {children}
    </div>
  );
}

export function Notice({ title, body, color, delay = 30 }: { title: string; body: string; color: string; delay?: number }) {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div style={{ width: 540, padding: "25px 29px", borderRadius: 25, background: "#ffffff15", border: "1px solid #ffffff32",
      opacity: interpolate(f, [delay, delay + 0.5 * fps], [0, 1], clamp),
      translate: `0 ${interpolate(f, [delay, delay + 0.8 * fps], [46, 0], clamp)}px` }}>
      <b style={{ color, fontSize: 28 }}>{title}</b>
      <div style={{ fontSize: 29, marginTop: 9, lineHeight: 1.35, color: "#f3f0fc" }}>{body}</div>
    </div>
  );
}

export function Chips({ color }: { color: string }) {
  return (
    <div style={{ display: "flex", gap: 13 }}>
      {["Desktop", "Tablet", "Mobile"].map((d) => (
        <span key={d} style={{ fontSize: 26, fontWeight: 700, padding: "11px 21px", borderRadius: 99, border: `1.5px solid ${color}`, color }}>{d}</span>
      ))}
    </div>
  );
}

export function EndCard({ brand, tagline, color, color2, bg }: { brand: string; tagline: string; color: string; color2: string; bg: string }) {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 38%, ${color}30, ${bg} 64%)`, alignItems: "center", justifyContent: "center", textAlign: "center", padding: "0 140px",
      opacity: interpolate(f, [0, 13], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
      <div style={{ width: 102, height: 102, borderRadius: 26, background: `linear-gradient(145deg, ${color}, ${color2})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 50, fontWeight: 800, color: "#0b1020" }}>
        {brand.replace(/[^A-Z]/g, "").slice(0, 1) || brand[0]}
      </div>
      <div style={{ fontSize: 108, fontWeight: 800, letterSpacing: -3, marginTop: 28, translate: `0 ${interpolate(f, [4, 0.8 * fps], [30, 0], clamp)}px` }}>{brand}</div>
      <div style={{ fontSize: 38, color: "#eee8fb", marginTop: 20, lineHeight: 1.35, maxWidth: 1120 }}>{tagline}</div>
      <div style={{ fontSize: 24, letterSpacing: 4, color, fontWeight: 700, marginTop: 40, textTransform: "uppercase" }}>Cross-platform · Desktop · Tablet · Mobile</div>
    </AbsoluteFill>
  );
}

export function AudioTrack({ music, cuts, dingAt = 17 * FPS + 34, chimeAt = 26 * FPS + 6 }: {
  music: string; cuts: number[]; dingAt?: number; chimeAt?: number;
}) {
  return (
    <>
      <Audio src={staticFile(music)} volume={(f) => interpolate(f, [0, FPS, DUR - 2.5 * FPS, DUR], [0, 0.55, 0.55, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })} />
      {cuts.map((s) => (
        <Sequence key={s} from={s} durationInFrames={22}><Audio src={staticFile("audio/sfx-whoosh.wav")} volume={0.5} /></Sequence>
      ))}
      <Sequence from={dingAt} durationInFrames={28}><Audio src={staticFile("audio/sfx-ding.wav")} volume={0.75} /></Sequence>
      <Sequence from={chimeAt} durationInFrames={50}><Audio src={staticFile("audio/sfx-chime.wav")} volume={0.8} /></Sequence>
    </>
  );
}

export function FilmShell({ bg, children }: { bg: string; children: React.ReactNode }) {
  return <AbsoluteFill style={{ background: bg, color: "#fff8eb", fontFamily: FONT }}>{children}</AbsoluteFill>;
}
