import { Composition, Sequence, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { AudioTrack, Browser, Callout, Chips, DUR, EndCard, Eyebrow, Fade, FilmShell, FPS, Notice, Phone, Rise, clamp } from "./common";

const A = "#ffb585", A2 = "#ff8f6b", BG = "#150d20";
const CASES = [
  ["LPMAS", "Greenhouse light monitoring", "#ffc46b"],
  ["PondWise", "A pond notebook that travels", "#3ec6a7"],
  ["FieldFix", "Repairs, verified with evidence", "#57c7e3"],
  ["Tech Bazaar PH", "A storefront with a real backend", "#b18cff"],
  ["ELPMS", "Campus light, mapped live", "#79e6df"],
] as const;

function Hook() {
  return (
    <Fade dur={4 * FPS} style={{ background: BG }}>
      <BrowserHero />
      <div style={{ position: "absolute", left: 105, top: 0, bottom: 0, display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <Eyebrow color={A}>Bukidnon, Philippines</Eyebrow>
        <Rise><div style={{ fontSize: 112, fontWeight: 700, lineHeight: 1.03, letterSpacing: -3, marginTop: 26 }}>Work that<br /><span style={{ color: A }}>speaks first.</span></div></Rise>
        <Rise delay={14}><div style={{ fontSize: 34, color: "#f0e2d8", marginTop: 28 }}>RJ Bernales · Full-stack developer</div></Rise>
      </div>
    </Fade>
  );
}
function BrowserHero() {
  return (
    <>
      <div style={{ position: "absolute", inset: 0, opacity: 0.3 }}><Browser src="promo/portfolio-desktop.png" height={1080} /></div>
      <div style={{ position: "absolute", inset: 0, background: `linear-gradient(90deg, ${BG}f5 30%, ${BG}b8 58%, ${BG}55)` }} />
    </>
  );
}

function Brand() {
  return (
    <Fade dur={3 * FPS} style={{ background: BG, alignItems: "center", justifyContent: "center", textAlign: "center" }}>
      <Rise><div style={{ fontSize: 120, fontWeight: 800, letterSpacing: -3 }}>RJ <span style={{ color: A }}>Bernales</span></div></Rise>
      <Rise delay={10}><div style={{ fontSize: 35, color: "#f3e6dc", marginTop: 16, maxWidth: 1050, lineHeight: 1.35 }}>I build web apps and connected devices that help teams track their work, spot problems and act sooner.</div></Rise>
    </Fade>
  );
}

function Desktop() {
  return (
    <Fade dur={5 * FPS} style={{ background: `radial-gradient(ellipse at 72% 40%, ${A}20, ${BG} 68%)`, padding: "60px 86px" }}>
      <Rise><div style={{ fontSize: 57, fontWeight: 700 }}>Every project. One home.</div></Rise>
      <div style={{ marginTop: 32 }}><Browser src="promo/portfolio-desktop.png" height={610} /></div>
      <Callout x={1050} y={430} tx={1080} ty={330} title="FEATURED WORK" body="Case studies, not just links" color={A} delay={26} />
      <Callout x={480} y={330} tx={320} ty={300} title="THE DEVELOPER" body="Full-stack, devices to dashboards" color={A2} delay={54} />
    </Fade>
  );
}

function Cases() {
  const f = useCurrentFrame();
  return (
    <Fade dur={5 * FPS} style={{ background: `linear-gradient(180deg, ${BG}, #090510)`, padding: "72px 100px" }}>
      <Eyebrow color={A}>Five case studies</Eyebrow>
      <div style={{ fontSize: 62, fontWeight: 700, marginTop: 20 }}>Each one, a real system.</div>
      <div style={{ display: "flex", gap: 22, marginTop: 46 }}>
        {CASES.map(([name, sub, color], i) => (
          <div key={name} style={{ flex: 1, borderRadius: 22, padding: "28px 24px", background: "#ffffff0d", borderTop: `5px solid ${color}`,
            opacity: interpolate(f, [i * 13, i * 13 + 15], [0, 1], clamp), translate: `0 ${interpolate(f, [i * 13, i * 13 + 17], [46, 0], clamp)}px` }}>
            <div style={{ fontSize: 31, fontWeight: 800, lineHeight: 1.15 }}>{name}</div>
            <div style={{ fontSize: 24, color: "#e8d9cf", marginTop: 12, lineHeight: 1.3 }}>{sub}</div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 44, fontSize: 31, color: "#e8d9cf" }}>Monitoring systems, a travelling notebook, a storefront — each with a problem, a decision, and an outcome.</div>
    </Fade>
  );
}

function PhoneScene() {
  return (
    <Fade dur={5 * FPS} style={{ background: `radial-gradient(ellipse at 78% 55%, ${A}24, ${BG} 66%)` }}>
      <div style={{ position: "absolute", left: 100, top: 0, bottom: 0, width: 760, display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <Eyebrow color={A}>Cross-platform reading</Eyebrow>
        <div style={{ fontSize: 88, fontWeight: 700, lineHeight: 1.05, marginTop: 26 }}>Read the work.<br /><span style={{ color: A }}>Anywhere.</span></div>
        <div style={{ marginTop: 36 }}><Chips color={A} /></div>
        <div style={{ marginTop: 46 }}><Notice title="RJ Bernales · Portfolio" body="New case study published. Take a look." color={A} delay={34} /></div>
      </div>
      <div style={{ position: "absolute", right: 150, top: 105 }}><Phone img="promo/portfolio-mobile.png" /></div>
    </Fade>
  );
}

function Pipeline() {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const steps = [["Edit locally", "SQLite editor on the laptop"], ["Build statically", "Only public fields ship"], ["Deploy", "Live while the laptop sleeps"]];
  return (
    <Fade dur={4 * FPS} style={{ background: BG, padding: "72px 90px" }}>
      <Eyebrow color={A}>How this site publishes</Eyebrow>
      <div style={{ display: "flex", gap: 26, marginTop: 52, alignItems: "stretch" }}>
        {steps.map(([t, b], i) => (
          <div key={t} style={{ flex: 1, display: "flex", alignItems: "center", gap: 20 }}>
            <div style={{ flex: 1, padding: "34px 30px", borderRadius: 23, background: "#ffffff0f", border: "1px solid #ffffff22",
              opacity: interpolate(f, [i * 16, i * 16 + 15], [0, 1], clamp) }}>
              <div style={{ fontSize: 36, fontWeight: 700 }}>{t}</div>
              <div style={{ fontSize: 27, color: "#e8d9cf", marginTop: 9, lineHeight: 1.3 }}>{b}</div>
            </div>
            {i < 2 && <div style={{ fontSize: 44, color: A, opacity: interpolate(f, [(i + 1) * 16, (i + 1) * 16 + 12], [0, 1], clamp) }}>→</div>}
          </div>
        ))}
      </div>
      <div style={{ marginTop: 46, fontSize: 30, color: "#e8d9cf" }}>No database port. No hosted inbox. The static site just works.</div>
      <Sequence from={Math.round(3.4 * fps)} durationInFrames={2}><></></Sequence>
    </Fade>
  );
}

export function PortfolioFilm() {
  return (
    <FilmShell bg={BG}>
      <Sequence durationInFrames={4 * FPS}><Hook /></Sequence>
      <Sequence from={4 * FPS} durationInFrames={3 * FPS}><Brand /></Sequence>
      <Sequence from={7 * FPS} durationInFrames={5 * FPS}><Desktop /></Sequence>
      <Sequence from={12 * FPS} durationInFrames={5 * FPS}><Cases /></Sequence>
      <Sequence from={17 * FPS} durationInFrames={5 * FPS}><PhoneScene /></Sequence>
      <Sequence from={22 * FPS} durationInFrames={4 * FPS}><Pipeline /></Sequence>
      <Sequence from={26 * FPS} durationInFrames={4 * FPS}><EndCard brand="RJ Bernales" tagline="Full-stack developer — connected devices that help teams act sooner." color={A} color2={A2} bg={BG} /></Sequence>
      <AudioTrack music="audio/music2-portfolio.wav" cuts={[4 * FPS, 7 * FPS, 12 * FPS, 17 * FPS, 22 * FPS, 26 * FPS]} />
    </FilmShell>
  );
}

export const PortfolioComposition = () => (
  <Composition id="RJsPortfolio" component={PortfolioFilm} durationInFrames={DUR} fps={FPS} width={1920} height={1080} />
);
