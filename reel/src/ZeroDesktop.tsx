import {
  AbsoluteFill,
  Audio,
  Composition,
  Img,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { Head, Kicker, Lift, Note, ease, pos } from "./Film";
import { ZeroCore } from "./ZeroCore";

const ice = "#6eefff",
  green = "#83f7be",
  panel = "#091d32",
  midnight = "#040c18";
const mono = { fontFamily: "monospace", letterSpacing: 0 };
function Wave({ width = 720 }: { width?: number }) {
  const f = useCurrentFrame();
  return (
    <svg width={width} height="124" viewBox="0 0 720 124">
      {Array.from({ length: 90 }, (_, i) => {
        const t = f * 0.2 + i * 0.29;
        const y =
          2 +
          Math.sin((i * Math.PI) / 90) ** 2 *
            (12 + 38 * Math.abs(Math.cos(t) * Math.sin(i * 0.1 - f * 0.05)));
        return (
          <path
            key={i}
            d={"M" + (4 + i * 8) + " " + (62 - y) + "v" + y * 2}
            stroke={ice}
            strokeWidth="4"
            strokeLinecap="round"
          />
        );
      })}
    </svg>
  );
}
function Hero({ end = false }: { end?: boolean }) {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div
        style={{
          ...pos(958, 70),
          transform:
            "scale(" +
            (0.72 + 0.28 * ease(f, 0, 38) + 0.025 * Math.sin(f / 23)) +
            ")",
        }}
      >
        <ZeroCore size={940} />
      </div>
      <div style={pos(123, end ? 278 : 201)}>
        <Kicker color={ice}>
          {end ? "Local AI   /   Linux" : "ZERO Desktop   /   Voice command"}
        </Kicker>
        <Head
          style={{
            fontSize: end ? 145 : 116,
            marginTop: 56,
            fontWeight: 600,
            letterSpacing: -6,
          }}
        >
          {end ? (
            <>
              ZERO
              <br />
              <span style={{ color: ice }}>Desktop</span>
            </>
          ) : (
            <>
              “Where did we
              <br />
              leave <span style={{ color: ice }}>off?”</span>
            </>
          )}
        </Head>
        {end ? (
          <Note style={{ marginTop: 46 }}>Pick up where you left off.</Note>
        ) : (
          <Lift delay={12} style={{ marginTop: 50 }}>
            <Wave />
          </Lift>
        )}
      </div>
    </AbsoluteFill>
  );
}
function Dashboard() {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ alignItems: "center" }}>
      <Head style={{ fontSize: 83, marginTop: 55 }}>
        Meet <span style={{ color: ice }}>ZERO</span>, your local assistant.
      </Head>
      <Lift
        delay={5}
        style={{
          ...pos(255, 185),
          width: 1410,
          height: 881,
          borderRadius: 29,
          border: "2px solid #2d5977",
          overflow: "hidden",
          transform:
            "perspective(2200px) rotateX(" +
            (11 - 11 * ease(f, 0, 68)) +
            "deg) scale(" +
            (0.91 + 0.08 * ease(f, 0, 114)) +
            ")",
          boxShadow: "0 9px 53px #008ffc24",
        }}
      >
        <Img src={staticFile("zero/dashboard.png")} style={{ width: "100%" }} />
        <div
          style={{
            ...pos(432, 102),
            width: 546,
            height: 546,
            borderRadius: "50%",
            background: "radial-gradient(#0a2545,#08182b 60%,#081526 70%)",
          }}
        >
          <ZeroCore size={546} />
        </div>
      </Lift>
    </AbsoluteFill>
  );
}
function Recall() {
  const f = useCurrentFrame();
  const command = "Recall Cedar deadline";
  return (
    <AbsoluteFill style={{ padding: "138px 140px" }}>
      <Kicker color={ice}>Project memory / Example</Kicker>
      <Head style={{ marginTop: 45, fontSize: 107 }}>
        Find a detail you saved.
      </Head>
      <Lift
        delay={10}
        style={{
          ...pos(144, 401),
          width: 1625,
          height: 420,
          border: "2px solid #34587a",
          borderRadius: 38,
          overflow: "hidden",
          background: panel,
        }}
      >
        <div
          style={{
            ...mono,
            fontSize: 52,
            padding: "53px 64px",
            background: "#102945",
            color: ice,
          }}
        >
          › {command.slice(0, Math.max(0, Math.floor((f - 17) / 1.6)))}
          <span style={{ opacity: f < 59 ? 1 : 0 }}>▏</span>
        </div>
        <Lift
          delay={61}
          style={{ padding: "58px 64px", fontSize: 64, letterSpacing: -2 }}
        >
          The Cedar deadline is <span style={{ color: green }}>Tuesday.</span>
        </Lift>
      </Lift>
      <Note delay={76} style={pos(150, 888)}>
        Keep notes and conversations organized by project.
      </Note>
      <Sequence from={61}>
        <Audio src={staticFile("audio/sfx-pop.wav")} volume={0.24} />
      </Sequence>
    </AbsoluteFill>
  );
}
function Monitor() {
  const f = useCurrentFrame();
  const done = f >= 68;
  return (
    <AbsoluteFill>
      <div style={pos(115, 250)}>
        <Kicker color={ice}>Screen watch / Example</Kicker>
        <Head style={{ marginTop: 45, fontSize: 100 }}>
          Step away from
          <br />
          the progress bar.
        </Head>
        <Note style={{ marginTop: 45 }}>
          Select an area. Get an alert
          <br />
          when it changes.
        </Note>
      </div>
      <Lift
        style={{
          ...pos(1040, 242),
          width: 770,
          height: 423,
          background: "#06101e",
          border: "2px solid #31506d",
          borderRadius: 25,
        }}
      >
        <div
          style={{
            ...mono,
            color: "#a7c1da",
            padding: "36px 45px",
            borderBottom: "2px solid #193653",
            fontSize: 30,
          }}
        >
          VIDEO EXPORT
        </div>
        <div
          style={{
            ...pos(37, 150),
            width: 690,
            height: 224,
            border: "3px dashed " + ice,
            borderRadius: 12,
            opacity: ease(f, 9, 29),
          }}
        />
        <div
          style={{
            ...pos(75, 197),
            fontSize: 52,
            color: done ? green : "white",
          }}
        >
          {done ? "Export complete" : "Rendering…"}
        </div>
        <div
          style={{
            ...pos(75, 294),
            width: 615,
            height: 24,
            background: "#27455a",
            borderRadius: 40,
          }}
        >
          <div
            style={{
              background: done ? green : ice,
              width: 86 + 14 * Math.min(1, f / 68) + "%",
              height: "100%",
              borderRadius: 40,
            }}
          />
        </div>
      </Lift>
      <Lift
        delay={80}
        style={{
          ...pos(1040, 718),
          color: green,
          fontSize: 47,
          letterSpacing: -1,
        }}
      >
        ✓ Change detected
      </Lift>
      <Sequence from={80}>
        <Audio src={staticFile("audio/sfx-ding.wav")} volume={0.25} />
      </Sequence>
    </AbsoluteFill>
  );
}
function Workflow() {
  const f = useCurrentFrame();
  const approved = f >= 119;
  return (
    <AbsoluteFill style={{ padding: "115px 125px" }}>
      <Kicker color={ice}>Scheduled workflow / Example</Kicker>
      <Head style={{ fontSize: 96, marginTop: 29 }}>
        A weekly update, <span style={{ color: ice }}>on your terms.</span>
      </Head>
      <div style={{ ...pos(138, 359), width: 990 }}>
        {[
          "Check GitHub activity",
          "Draft an update locally",
          "Save the draft as a text file",
        ].map((text, i) => (
          <Lift
            key={i}
            delay={i * 14 + 8}
            style={{
              borderBottom: "2px solid #294660",
              display: "flex",
              gap: 45,
              alignItems: "center",
              height: 152,
              fontSize: 55,
              letterSpacing: -2,
            }}
          >
            <span
              style={{ ...mono, color: approved ? green : ice, fontSize: 38 }}
            >
              {f > 125 + i * 12 ? "✓" : "0" + (i + 1)}
            </span>
            {text}
          </Lift>
        ))}
      </div>
      <Lift
        delay={43}
        style={{
          ...pos(1210, 412),
          width: 535,
          padding: "40px 36px",
          borderRadius: 26,
          border: "2px solid #33627b",
          background: panel,
        }}
      >
        <Kicker color={ice}>Review this run</Kicker>
        <div style={{ fontSize: 52, margin: "32px 0 45px" }}>
          Project update
        </div>
        <div
          style={{
            textAlign: "center",
            fontSize: 41,
            padding: "26px 10px",
            background: approved ? green : ice,
            color: midnight,
            borderRadius: 20,
            letterSpacing: -1,
            scale: String(1 - 0.05 * Math.exp(-(((f - 119) / 5) ** 2))),
          }}
        >
          {approved ? "Approved ✓" : "Approve this run"}
        </div>
      </Lift>
      <Note delay={55} style={pos(140, 903)}>
        You review the steps before ZERO runs them.
      </Note>
      <Sequence from={119}>
        <Audio src={staticFile("audio/sfx-click.wav")} volume={0.32} />
      </Sequence>
    </AbsoluteFill>
  );
}
function Sweep() {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(90deg,transparent,#39bfff70 38%,#aaffff 50%,#39bfff88 59%,transparent)",
        transform: "translateX(" + (f - 7) * 16 + "%) skewX(-17deg)",
      }}
    />
  );
}
function DesktopFilm() {
  return (
    <AbsoluteFill
      style={{
        fontFamily: "Arial, sans-serif",
        fontWeight: 600,
        color: "#f2faff",
        letterSpacing: -2,
        background: "radial-gradient(ellipse at 70% 50%,#0a2847,#030a15 72%)",
      }}
    >
      <Audio src={staticFile("zero/desktop.m4a")} />
      <Sequence name="Ask ZERO" durationInFrames={120}>
        <Hero />
      </Sequence>
      <Sequence name="Desktop dashboard" from={120} durationInFrames={150}>
        <Dashboard />
      </Sequence>
      <Sequence name="Recall a deadline" from={270} durationInFrames={150}>
        <Recall />
      </Sequence>
      <Sequence name="Watch an export" from={420} durationInFrames={150}>
        <Monitor />
      </Sequence>
      <Sequence
        name="Approve the weekly draft"
        from={570}
        durationInFrames={180}
      >
        <Workflow />
      </Sequence>
      <Sequence name="ZERO Desktop" from={750} durationInFrames={150}>
        <Hero end />
      </Sequence>
      {[120, 270, 420, 570, 750].map((at) => (
        <Sequence key={at} from={at - 7} durationInFrames={15} name="Scanner">
          <Sweep />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
}
export const ZeroDesktopComposition = () => (
  <Composition
    id="ZeroDesktop"
    component={DesktopFilm}
    durationInFrames={900}
    fps={30}
    width={1920}
    height={1080}
  />
);
