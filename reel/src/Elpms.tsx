import { AbsoluteFill, Composition, Img, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { AudioTrack, Browser, Callout, Chips, DUR, EndCard, Eyebrow, Fade, FilmShell, FPS, Notice, Phone, Rise, clamp } from "./common";

const A = "#ffc46b", A2 = "#79e6df", BG = "#081226";
const BUILDINGS = [
  ["BSBA Building", 117.6, "#ff7a59", "High"],
  ["NBSC Clinic", 54.1, A, "Moderate"],
  ["NBSC Library", 35.3, A, "Moderate"],
  ["ICS Laboratory", 33.6, A, "Moderate"],
] as const;

function Hook() {
  const f = useCurrentFrame();
  return (
    <Fade dur={4 * FPS} style={{ background: BG }}>
      <Img src={staticFile("promo/elpms-desktop.png")} style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.55, scale: String(interpolate(f, [0, 120], [1.05, 1.13], { extrapolateRight: "clamp" })) }} />
      <AbsoluteFill style={{ background: `linear-gradient(90deg, ${BG}f0 20%, ${BG}88 55%, transparent)` }} />
      <div style={{ position: "absolute", left: 105, top: 0, bottom: 0, display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <Eyebrow color={A}>NBSC Campus · Environmental Monitoring</Eyebrow>
        <Rise><div style={{ fontSize: 110, fontWeight: 700, lineHeight: 1.03, letterSpacing: -3, marginTop: 26 }}>How bright is<br /><span style={{ color: A }}>your campus at night?</span></div></Rise>
        <Rise delay={14}><div style={{ fontSize: 33, color: "#e6ecf8", marginTop: 28 }}>Six light sensors watch every building, all night.</div></Rise>
      </div>
      <Callout x={1060} y={430} tx={1120} ty={300} title="LIGHT SOURCE" body="Buildings under watch" color={A} delay={30} />
      <Callout x={920} y={620} tx={980} ty={700} title="SENSOR LEVEL" body="Measure light where it falls" color={A2} delay={56} />
    </Fade>
  );
}

function Brand() {
  return (
    <Fade dur={3 * FPS} style={{ background: BG, alignItems: "center", justifyContent: "center", textAlign: "center" }}>
      <Rise><div style={{ fontSize: 126, fontWeight: 800, letterSpacing: -3 }}>ELPMS</div></Rise>
      <Rise delay={10}><div style={{ fontSize: 35, color: "#e6ecf8", marginTop: 16 }}>Environmental Light Pollution Monitoring System</div></Rise>
    </Fade>
  );
}

function Desktop() {
  return (
    <Fade dur={5 * FPS} style={{ background: `radial-gradient(ellipse at 72% 40%, ${A}1e, ${BG} 68%)`, padding: "60px 86px" }}>
      <Rise><div style={{ fontSize: 57, fontWeight: 700 }}>Six sensors. One campus map.</div></Rise>
      <div style={{ marginTop: 32 }}><Browser src="promo/elpms-desktop.png" height={610} /></div>
      <Callout x={1390} y={430} tx={1300} ty={330} title="SENSORS ONLINE" body="6 of 6 reporting now" color={A2} delay={26} />
      <Callout x={560} y={660} tx={430} ty={470} title="LIVE READINGS" body="Lux by building, timestamped" color={A} delay={54} />
    </Fade>
  );
}

function Bars() {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <Fade dur={5 * FPS} style={{ background: `linear-gradient(180deg, ${BG}, #040912)`, padding: "72px 100px" }}>
      <Eyebrow color={A}>Light intensity (lux) by building</Eyebrow>
      <div style={{ fontSize: 62, fontWeight: 700, marginTop: 20 }}>Spot the building that glows.</div>
      <div style={{ marginTop: 48, display: "flex", flexDirection: "column", gap: 27 }}>
        {BUILDINGS.map(([name, lux, color, level], i) => {
          const w = interpolate(f, [(0.4 + i * 0.42) * fps, (1.3 + i * 0.42) * fps], [0, (lux / 130) * 1180], clamp);
          return (
            <div key={name} style={{ display: "flex", alignItems: "center", gap: 24 }}>
              <div style={{ width: 300, fontSize: 29, fontWeight: 650 }}>{name}</div>
              <div style={{ flex: 1, height: 44, background: "#ffffff12", borderRadius: 10, overflow: "hidden" }}>
                <div style={{ width: w, height: "100%", background: color, borderRadius: 10 }} />
              </div>
              <div style={{ width: 215, fontSize: 29, color }}>{Math.round(lux * interpolate(f, [(0.4 + i * 0.42) * fps, (1.3 + i * 0.42) * fps], [0, 1], clamp))} lux · {level}</div>
            </div>
          );
        })}
      </div>
      <div style={{ marginTop: 42, fontSize: 30, color: "#dbe6f7" }}>One building runs high while the rest stay moderate — that's where the team looks first.</div>
    </Fade>
  );
}

function PhoneScene() {
  return (
    <Fade dur={5 * FPS} style={{ background: `radial-gradient(ellipse at 78% 55%, ${A}22, ${BG} 66%)` }}>
      <div style={{ position: "absolute", left: 100, top: 0, bottom: 0, width: 760, display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <Eyebrow color={A}>Cross-platform</Eyebrow>
        <div style={{ fontSize: 88, fontWeight: 700, lineHeight: 1.05, marginTop: 26 }}>The campus,<br /><span style={{ color: A }}>in your pocket.</span></div>
        <div style={{ marginTop: 36 }}><Chips color={A} /></div>
        <div style={{ marginTop: 46 }}><Notice title="ELPMS · BSBA Building" body="High light pollution recorded. Sensor online." color={A} delay={34} /></div>
      </div>
      <div style={{ position: "absolute", right: 150, top: 105 }}><Phone img="promo/elpms-mobile.png" /></div>
    </Fade>
  );
}

function Roles() {
  const roles = [
    ["Admin", "promo/elpms-admin.png", "Users, activity log, settings"],
    ["Manager", "promo/elpms-manager.png", "Requests and building status"],
    ["User", "promo/elpms-desktop.png", "Campus map and data requests"],
  ] as const;
  return (
    <Fade dur={4 * FPS} style={{ background: BG, padding: "68px 84px" }}>
      <Eyebrow color={A}>Every role, one system</Eyebrow>
      <div style={{ display: "flex", gap: 30, marginTop: 38 }}>
        {roles.map(([role, img, body], i) => (
          <Rise key={role} delay={i * 15} style={{ flex: 1 }}>
            <div style={{ borderRadius: 22, overflow: "hidden", border: "1px solid #ffffff26", background: "#0d1730" }}>
              <Img src={staticFile(img)} style={{ width: "100%", height: 330, objectFit: "cover", objectPosition: "top", display: "block" }} />
              <div style={{ padding: "22px 24px" }}>
                <div style={{ fontSize: 34, fontWeight: 800, color: i === 1 ? A2 : A }}>{role}</div>
                <div style={{ fontSize: 25, color: "#dbe6f7", marginTop: 7, lineHeight: 1.3 }}>{body}</div>
              </div>
            </div>
          </Rise>
        ))}
      </div>
    </Fade>
  );
}

export function ElpmsFilm() {
  return (
    <FilmShell bg={BG}>
      <Sequence durationInFrames={4 * FPS}><Hook /></Sequence>
      <Sequence from={4 * FPS} durationInFrames={3 * FPS}><Brand /></Sequence>
      <Sequence from={7 * FPS} durationInFrames={5 * FPS}><Desktop /></Sequence>
      <Sequence from={12 * FPS} durationInFrames={5 * FPS}><Bars /></Sequence>
      <Sequence from={17 * FPS} durationInFrames={5 * FPS}><PhoneScene /></Sequence>
      <Sequence from={22 * FPS} durationInFrames={4 * FPS}><Roles /></Sequence>
      <Sequence from={26 * FPS} durationInFrames={4 * FPS}><EndCard brand="ELPMS" tagline="See the light. Protect the night." color={A} color2={A2} bg={BG} /></Sequence>
      <AudioTrack music="audio/music2-elpms.wav" cuts={[4 * FPS, 7 * FPS, 12 * FPS, 17 * FPS, 22 * FPS, 26 * FPS]} />
    </FilmShell>
  );
}

export const ElpmsComposition = () => (
  <Composition id="ELPMS" component={ElpmsFilm} durationInFrames={DUR} fps={FPS} width={1920} height={1080} />
);
