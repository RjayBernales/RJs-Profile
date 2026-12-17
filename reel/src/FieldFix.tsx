import { Composition, Img, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { AudioTrack, Browser, Callout, Chips, DUR, EndCard, Eyebrow, Fade, FilmShell, FPS, Notice, Phone, Rise, clamp } from "./common";

const A = "#57c7e3", A2 = "#7ee2a8", BG = "#071422";

function Telemetry({ height = 330 }: { height?: number }) {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const draw = interpolate(f, [8, 2.2 * fps], [0, 1], clamp);
  const pts: string[] = [];
  for (let i = 0; i <= 60; i++) {
    const x = 40 + i * 15;
    const fresh = i < 34;
    const y = fresh ? 150 - 34 * Math.sin(i * 0.55) - (i % 7) * 3 : 238;
    pts.push(`${x} ${y}`);
  }
  const upto = Math.max(2, Math.floor(60 * draw));
  return (
    <svg viewBox="0 0 960 300" style={{ width: "100%", height }}>
      {[70, 140, 210].map((y) => <path key={y} d={`M40 ${y}H930`} stroke="#5b7a9440" />)}
      <path d={`M${pts.slice(0, upto).join(" L")}`} fill="none" stroke={A} strokeWidth={6} strokeLinecap="round" />
      <path d="M550 238H930" stroke="#ff9c60" strokeWidth={3} strokeDasharray="9 8" opacity={draw > 0.62 ? 1 : 0} />
      {draw > 0.62 && <text x={700} y={272} fill="#ff9c60" fontSize={25} fontWeight={700}>DELIVERY STALE</text>}
    </svg>
  );
}

function Hook() {
  return (
    <Fade dur={4 * FPS} style={{ background: `linear-gradient(180deg, #0a1e33, ${BG})`, padding: "80px 100px" }}>
      <Eyebrow color={A}>Environmental monitoring stations</Eyebrow>
      <div style={{ display: "flex", gap: 60, alignItems: "center", marginTop: 30 }}>
        <div style={{ width: 760 }}>
          <Rise><div style={{ fontSize: 108, fontWeight: 700, lineHeight: 1.03, letterSpacing: -3 }}>Why did the<br /><span style={{ color: A }}>readings stop?</span></div></Rise>
          <Rise delay={14}><div style={{ fontSize: 33, color: "#d4e9f4", marginTop: 28 }}>A frozen dashboard can look like a failed sensor — even when the station is still collecting.</div></Rise>
        </div>
        <div style={{ flex: 1, background: "#0d2136", border: "1px solid #ffffff20", borderRadius: 24, padding: "26px 10px" }}><Telemetry /></div>
      </div>
    </Fade>
  );
}

function Brand() {
  return (
    <Fade dur={3 * FPS} style={{ background: BG, alignItems: "center", justifyContent: "center", textAlign: "center" }}>
      <Rise><div style={{ fontSize: 124, fontWeight: 800, letterSpacing: -3 }}>Field<span style={{ color: A }}>Fix</span></div></Rise>
      <Rise delay={10}><div style={{ fontSize: 35, color: "#d8ecf6", marginTop: 16 }}>Evidence before action. Verified recovery after repair.</div></Rise>
    </Fade>
  );
}

function Desktop() {
  return (
    <Fade dur={5 * FPS} style={{ background: `radial-gradient(ellipse at 72% 40%, ${A}20, ${BG} 68%)`, padding: "60px 86px" }}>
      <Rise><div style={{ fontSize: 57, fontWeight: 700 }}>Find where delivery stops.</div></Rise>
      <div style={{ marginTop: 32 }}><Browser src="promo/fieldfix-desktop.png" height={610} /></div>
      <Callout x={620} y={520} tx={660} ty={360} title="DEVICE VS DASHBOARD" body="Compare both sides of delivery" color={A} delay={26} />
      <Callout x={1420} y={640} tx={1300} ty={430} title="DIAGNOSTICS" body="Every check leaves evidence" color={A2} delay={54} />
    </Fade>
  );
}

function Diagnosis() {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const steps = [
    ["Get station status", "Station is sampling on device"],
    ["Compare local vs dashboard", "Local fresh · dashboard stale"],
    ["Check transport config", "Topic delivery found paused"],
    ["Approve one exact change", "Nothing changes without you"],
  ];
  return (
    <Fade dur={5 * FPS} style={{ background: `linear-gradient(180deg, ${BG}, #040c16)`, padding: "72px 100px" }}>
      <Eyebrow color={A}>Step by step, with evidence</Eyebrow>
      <div style={{ fontSize: 62, fontWeight: 700, marginTop: 22 }}>Trace it. Then fix it.</div>
      <div style={{ display: "flex", gap: 50, marginTop: 42 }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 20 }}>
          {steps.map(([t, b], i) => {
            const at = (0.55 + i * 0.8) * fps;
            const done = f > at;
            return (
              <div key={t} style={{ display: "flex", gap: 22, alignItems: "center", padding: "25px 30px", borderRadius: 22, background: "#ffffff0e", border: `1px solid ${done ? A2 : "#ffffff22"}`,
                opacity: interpolate(f, [i * 12, i * 12 + 14], [0, 1], clamp) }}>
                <span style={{ width: 48, height: 48, borderRadius: 99, background: done ? A2 : "#ffffff1c", color: done ? "#07271a" : "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, fontWeight: 800 }}>{done ? "✓" : i + 1}</span>
                <div><div style={{ fontSize: 35, fontWeight: 700 }}>{t}</div><div style={{ fontSize: 27, color: "#c8e4f2", marginTop: 4 }}>{b}</div></div>
              </div>
            );
          })}
        </div>
        <div style={{ width: 560, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ border: `4px solid ${A2}`, color: A2, fontSize: 43, fontWeight: 800, padding: "26px 38px", borderRadius: 18, rotate: "-7deg", textAlign: "center", lineHeight: 1.15,
            opacity: interpolate(f, [3.1 * fps, 3.45 * fps], [0, 1], clamp), scale: String(interpolate(f, [3.1 * fps, 3.5 * fps], [1.7, 1], clamp)) }}>
            RECOVERY<br />VERIFIED
          </div>
        </div>
      </div>
    </Fade>
  );
}

function PhoneScene() {
  return (
    <Fade dur={5 * FPS} style={{ background: `radial-gradient(ellipse at 78% 55%, ${A}24, ${BG} 66%)` }}>
      <div style={{ position: "absolute", left: 100, top: 0, bottom: 0, width: 760, display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <Eyebrow color={A}>Cross-platform, field-ready</Eyebrow>
        <div style={{ fontSize: 88, fontWeight: 700, lineHeight: 1.05, marginTop: 26 }}>Prove the<br /><span style={{ color: A }}>repair worked.</span></div>
        <div style={{ marginTop: 36 }}><Chips color={A} /></div>
        <div style={{ marginTop: 46 }}><Notice title="FieldFix · Station 01" body="Recovery verified. Fresh readings are arriving." color={A2} delay={34} /></div>
      </div>
      <div style={{ position: "absolute", right: 440, top: 235, width: 320, borderRadius: 22, overflow: "hidden", border: "5px solid #3c4c5e", boxShadow: "0 24px 80px #000b" }}>
        <Img src={staticFile("promo/fieldfix-tablet.png")} style={{ width: "100%", height: 430, objectFit: "cover", objectPosition: "top", display: "block" }} />
      </div>
      <div style={{ position: "absolute", right: 130, top: 105 }}><Phone img="promo/fieldfix-mobile.png" /></div>
    </Fade>
  );
}

function Features() {
  return (
    <Fade dur={4 * FPS} style={{ background: BG, padding: "70px 88px" }}>
      <Eyebrow color={A}>Built for the field</Eyebrow>
      <div style={{ display: "flex", gap: 42, marginTop: 42 }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 22 }}>
          {[["Investigations", "Open a case per station"], ["Simulator", "Rehearse failures safely"], ["Guide", "A clear path to recovery"]].map(([t, b], i) => (
            <Rise key={t} delay={i * 15}>
              <div style={{ padding: "29px 34px", borderRadius: 23, background: "#ffffff0f", border: "1px solid #ffffff22" }}>
                <div style={{ fontSize: 38, fontWeight: 700 }}><span style={{ color: A, marginRight: 15 }}>{String(i + 1).padStart(2, "0")}</span>{t}</div>
                <div style={{ fontSize: 28, color: "#c8e4f2", marginTop: 7 }}>{b}</div>
              </div>
            </Rise>
          ))}
        </div>
        <div style={{ width: 740 }}><Browser src="promo/fieldfix-desktop.png" height={430} /></div>
      </div>
    </Fade>
  );
}

export function FieldFixFilm() {
  return (
    <FilmShell bg={BG}>
      <Sequence durationInFrames={4 * FPS}><Hook /></Sequence>
      <Sequence from={4 * FPS} durationInFrames={3 * FPS}><Brand /></Sequence>
      <Sequence from={7 * FPS} durationInFrames={5 * FPS}><Desktop /></Sequence>
      <Sequence from={12 * FPS} durationInFrames={5 * FPS}><Diagnosis /></Sequence>
      <Sequence from={17 * FPS} durationInFrames={5 * FPS}><PhoneScene /></Sequence>
      <Sequence from={22 * FPS} durationInFrames={4 * FPS}><Features /></Sequence>
      <Sequence from={26 * FPS} durationInFrames={4 * FPS}><EndCard brand="FieldFix" tagline="Evidence before action. Verified recovery after repair." color={A} color2={A2} bg={BG} /></Sequence>
      <AudioTrack music="audio/music2-fieldfix.wav" cuts={[4 * FPS, 7 * FPS, 12 * FPS, 17 * FPS, 22 * FPS, 26 * FPS]} />
    </FilmShell>
  );
}

export const FieldFixComposition = () => (
  <Composition id="FieldFix" component={FieldFixFilm} durationInFrames={DUR} fps={FPS} width={1920} height={1080} />
);
