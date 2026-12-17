import { Composition, Sequence, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { AudioTrack, Browser, Callout, Chips, DUR, EndCard, Eyebrow, Fade, FilmShell, FPS, Notice, Phone, Rise, clamp } from "./common";

const A = "#3ec6a7", A2 = "#9be15d", BG = "#06201f";

function PondArt() {
  const f = useCurrentFrame();
  return (
    <svg viewBox="0 0 900 620" style={{ position: "absolute", right: 40, top: 210, width: 900, opacity: 0.95 }}>
      {[0, 1, 2, 3].map((i) => (
        <path key={i} d={`M0 ${330 + i * 62} Q 150 ${300 + i * 62 + 16 * Math.sin(f / 22 + i)} 300 ${330 + i * 62} T 600 ${330 + i * 62} T 900 ${330 + i * 62}`}
          fill="none" stroke={i % 2 ? A : A2} strokeWidth={5} opacity={0.5 - i * 0.07} />
      ))}
      {[{ y: 385, s: 0.5, d: 0 }, { y: 445, s: 0.34, d: 90 }, { y: 405, s: 0.42, d: 180 }].map((fish, i) => {
        const x = 110 + ((f * fish.s + fish.d) % 700);
        return (
          <g key={i} transform={`translate(${x} ${fish.y + 9 * Math.sin(f / 14 + i * 2)})`}>
            <ellipse rx={34} ry={15} fill={i === 1 ? "#ffb35c" : A2} />
            <path d="M-32 0 L-54 -14 L-54 14 Z" fill={i === 1 ? "#ffb35c" : A2} />
            <circle cx={17} cy={-4} r={3.6} fill="#063" />
          </g>
        );
      })}
      {Array.from({ length: 9 }, (_, i) => (
        <circle key={i} cx={140 + i * 82} cy={300 - ((f * 0.7 + i * 37) % 130)} r={4 + (i % 3)} fill="#bff3e4" opacity={0.7} />
      ))}
    </svg>
  );
}

function Hook() {
  return (
    <Fade dur={4 * FPS} style={{ background: `linear-gradient(180deg, #0a2e2a, ${BG})` }}>
      <PondArt />
      <div style={{ position: "absolute", left: 105, top: 0, bottom: 0, display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <Eyebrow color={A}>Your daily pond notebook</Eyebrow>
        <Rise>
          <div style={{ fontSize: 116, fontWeight: 700, lineHeight: 1.03, letterSpacing: -3, marginTop: 28 }}>
            A little care.<br /><span style={{ color: A }}>A healthier pond.</span>
          </div>
        </Rise>
        <Rise delay={14}><div style={{ fontSize: 35, color: "#d9f2e8", marginTop: 30 }}>Fish, feeding and daily pond work — together.</div></Rise>
      </div>
    </Fade>
  );
}

function Brand() {
  const f = useCurrentFrame();
  return (
    <Fade dur={3 * FPS} style={{ background: BG, alignItems: "center", justifyContent: "center", textAlign: "center" }}>
      {[0, 1, 2].map((i) => (
        <div key={i} style={{ position: "absolute", width: 240 + i * 130, height: 240 + i * 130, borderRadius: 999, border: `2px solid ${A}`, opacity: 0.35 - i * 0.09, scale: String(1 + 0.05 * Math.sin(f / 16 + i)) }} />
      ))}
      <Rise><div style={{ fontSize: 126, fontWeight: 800, letterSpacing: -3 }}>Pond<span style={{ color: A }}>Wise</span></div></Rise>
      <Rise delay={10}><div style={{ fontSize: 35, color: "#dcf3e9", marginTop: 16 }}>Your daily pond notebook</div></Rise>
    </Fade>
  );
}

function Desktop() {
  return (
    <Fade dur={5 * FPS} style={{ background: `radial-gradient(ellipse at 72% 40%, ${A}22, ${BG} 68%)`, padding: "60px 86px" }}>
      <Rise><div style={{ fontSize: 57, fontWeight: 700 }}>Today at Tilapia pond.</div></Rise>
      <div style={{ marginTop: 32 }}><Browser src="promo/pondwise-desktop.png" height={610} /></div>
      <Callout x={1180} y={585} tx={1230} ty={430} title="NEEDS ATTENTION" body="Observe fish appetite" color={A} delay={26} />
      <Callout x={760} y={470} tx={300} ty={330} title="WATER CHECK" body="Latest pH 7.2 · 28 °C" color={A2} delay={52} />
    </Fade>
  );
}

function DayLog() {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const rows = [
    ["Feed today", "3.20 kg given this morning", A],
    ["Water observation", "pH 7.2 · Temperature 28 °C", A2],
    ["Work due", "Observe fish appetite — 1 task", "#ffb35c"],
  ] as const;
  return (
    <Fade dur={5 * FPS} style={{ background: `linear-gradient(180deg, ${BG}, #041413)`, padding: "74px 100px" }}>
      <Eyebrow color={A}>One day, fully logged</Eyebrow>
      <div style={{ fontSize: 64, fontWeight: 700, marginTop: 24 }}>Nothing slips through.</div>
      <div style={{ marginTop: 46, display: "flex", flexDirection: "column", gap: 24, width: 1060 }}>
        {rows.map(([title, body, color], i) => {
          const doneAt = (0.7 + i * 0.85) * fps;
          const done = f > doneAt;
          return (
            <div key={title} style={{ display: "flex", gap: 26, alignItems: "center", padding: "31px 36px", borderRadius: 24, background: "#ffffff10", border: "1px solid #ffffff22",
              opacity: interpolate(f, [i * 14, i * 14 + 16], [0, 1], clamp), translate: `0 ${interpolate(f, [i * 14, i * 14 + 18], [38, 0], clamp)}px` }}>
              <span style={{ width: 52, height: 52, borderRadius: 99, border: `3px solid ${color}`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 31, color, fontWeight: 800 }}>{done ? "✓" : ""}</span>
              <div><div style={{ fontSize: 39, fontWeight: 700, textDecoration: done ? "line-through" : "none", opacity: done ? 0.65 : 1 }}>{title}</div>
              <div style={{ fontSize: 29, color: "#cfeee2", marginTop: 5 }}>{body}</div></div>
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", right: 110, top: 300, textAlign: "center" }}>
        <div style={{ fontSize: 128, fontWeight: 800, color: A }}>{(6.4 + 0.8 * interpolate(f, [20, 100], [0, 1], clamp)).toFixed(1)}</div>
        <div style={{ fontSize: 29, color: "#cfeee2" }}>latest water pH, in range</div>
      </div>
    </Fade>
  );
}

function PhoneScene() {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <Fade dur={5 * FPS} style={{ background: `radial-gradient(ellipse at 78% 55%, ${A}26, ${BG} 66%)` }}>
      <div style={{ position: "absolute", left: 100, top: 0, bottom: 0, width: 780, display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <Eyebrow color={A}>Cross-platform</Eyebrow>
        <div style={{ fontSize: 90, fontWeight: 700, lineHeight: 1.05, marginTop: 26 }}>Your pond,<br /><span style={{ color: A }}>in your pocket.</span></div>
        <div style={{ marginTop: 36 }}><Chips color={A} /></div>
        <div style={{ marginTop: 44, display: "flex", flexDirection: "column", gap: 16 }}>
          {["What's happening at your pond?", "Feeding is on track. Water looks stable today."].map((m, i) => (
            <div key={m} style={{ alignSelf: i ? "flex-start" : "flex-end", maxWidth: 520, padding: "19px 24px", borderRadius: 22, fontSize: 27, lineHeight: 1.3,
              background: i ? "#ffffff14" : A, color: i ? "#eef" : "#06231d", fontWeight: i ? 400 : 650,
              opacity: interpolate(f, [(0.7 + i * 0.8) * fps, (1.1 + i * 0.8) * fps], [0, 1], clamp) }}>{m}</div>
          ))}
        </div>
        <div style={{ marginTop: 30 }}><Notice title="PondWise Helper" body="Ask anything about your pond." color={A} delay={66} /></div>
      </div>
      <div style={{ position: "absolute", right: 150, top: 110 }}><Phone img="promo/pondwise-mobile.png" /></div>
    </Fade>
  );
}

function Features() {
  return (
    <Fade dur={4 * FPS} style={{ background: BG, padding: "70px 88px" }}>
      <Eyebrow color={A}>The whole pond, kept</Eyebrow>
      <div style={{ display: "flex", gap: 42, marginTop: 42 }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 22 }}>
          {[["Fish stock", "Know what's in every pond"], ["Feed & tools", "Log feed, estimate the day"], ["Money", "Keep cash records beside the work"]].map(([t, b], i) => (
            <Rise key={t} delay={i * 15}>
              <div style={{ padding: "29px 34px", borderRadius: 23, background: "#ffffff0f", border: "1px solid #ffffff22" }}>
                <div style={{ fontSize: 38, fontWeight: 700 }}><span style={{ color: A, marginRight: 15 }}>{String(i + 1).padStart(2, "0")}</span>{t}</div>
                <div style={{ fontSize: 28, color: "#cfeee2", marginTop: 7 }}>{b}</div>
              </div>
            </Rise>
          ))}
        </div>
        <div style={{ width: 740 }}><Browser src="promo/pondwise-desktop.png" height={430} /></div>
      </div>
    </Fade>
  );
}

export function PondWiseFilm() {
  return (
    <FilmShell bg={BG}>
      <Sequence durationInFrames={4 * FPS}><Hook /></Sequence>
      <Sequence from={4 * FPS} durationInFrames={3 * FPS}><Brand /></Sequence>
      <Sequence from={7 * FPS} durationInFrames={5 * FPS}><Desktop /></Sequence>
      <Sequence from={12 * FPS} durationInFrames={5 * FPS}><DayLog /></Sequence>
      <Sequence from={17 * FPS} durationInFrames={5 * FPS}><PhoneScene /></Sequence>
      <Sequence from={22 * FPS} durationInFrames={4 * FPS}><Features /></Sequence>
      <Sequence from={26 * FPS} durationInFrames={4 * FPS}><EndCard brand="PondWise" tagline="One pond. One day at a time." color={A} color2={A2} bg={BG} /></Sequence>
      <AudioTrack music="audio/music2-pondwise.wav" cuts={[4 * FPS, 7 * FPS, 12 * FPS, 17 * FPS, 22 * FPS, 26 * FPS]} />
    </FilmShell>
  );
}

export const PondWiseComposition = () => (
  <Composition id="PondWise" component={PondWiseFilm} durationInFrames={DUR} fps={FPS} width={1920} height={1080} />
);
