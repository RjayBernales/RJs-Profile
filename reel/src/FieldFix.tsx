import { AbsoluteFill, Composition, Sequence, useCurrentFrame } from "remotion";
import { Film, Head, Kicker, Lift, Note, Picture, ease, pos } from "./Film";
const lime = "#91f3c6",
  orange = "#ff956a";
function Trace({ fixed = false }: { fixed?: boolean }) {
  const f = useCurrentFrame();
  const path = Array.from({ length: 201 }, (_, i) => [
    i * 10 - 35,
    793 + 63 * Math.sin(i / 9) + 43 * Math.cos(i / 5.6) + 9 * Math.sin(i / 2),
  ])
    .map((p) => p.join(","))
    .join(" ");
  const x = 300 + f * 17;
  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(ellipse at 72% 85%,#124a4b,#071825 75%)",
      }}
    >
      <svg width="1920" height="1080">
        {Array.from({ length: 11 }, (_, i) => (
          <path
            key={i}
            d={"M0 " + (550 + i * 50) + "h1920"}
            stroke="#ffffff16"
            strokeWidth="2"
          />
        ))}
        <clipPath id="draw">
          <rect width={x} height="1080" />
        </clipPath>
        <g clipPath="url(#draw)">
          <polyline points={path} stroke={lime} strokeWidth="10" fill="none" />
          {!fixed && (
            <>
              <path
                d="M870 555v450"
                stroke={orange}
                strokeWidth="3"
                strokeDasharray="10 12"
              />
              <path d="M870 793H1920" stroke={orange} strokeWidth="9" />
              <circle cx="870" cy="793" r="18" fill={orange} />
            </>
          )}
        </g>
      </svg>
      <div style={pos(125, 137)}>
        <Kicker color={lime}>FieldFix / Station simulator</Kicker>
        <Head style={{ marginTop: 39, fontSize: 117 }}>
          {fixed ? (
            <>
              FieldFix
              <br />
              <span style={{ color: lime }}>Prove the repair worked.</span>
            </>
          ) : (
            <>
              The sensor is still running.
              <br />
              <span style={{ color: orange }}>Why did the data stop?</span>
            </>
          )}
        </Head>
      </div>
      <Lift
        delay={32}
        style={{
          ...pos(950, 630),
          fontSize: 39,
          letterSpacing: 0,
          color: fixed ? lime : orange,
        }}
      >
        {fixed ? "Fresh samples arriving" : "Dashboard frozen"}
      </Lift>
    </AbsoluteFill>
  );
}
function Evidence() {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ padding: "120px 125px" }}>
      <Kicker color={lime}>01 / Station simulator</Kicker>
      <Head style={{ marginTop: 34 }}>Compare both ends.</Head>
      {["Local sensor", "Dashboard"].map((s, i) => (
        <Lift
          key={s}
          delay={12 + i * 10}
          style={{
            ...pos(125, 400 + i * 237),
            width: 1650,
            borderTop: "2px solid #ffffff38",
            paddingTop: 42,
            display: "flex",
            alignItems: "center",
            fontSize: 63,
          }}
        >
          <div style={{ width: 565 }}>{s}</div>
          <div
            style={{
              width: 620,
              color: i ? orange : lime,
              fontSize: 110,
              fontVariantNumeric: "tabular-nums",
            }}
          >
            {i ? "16.38" : (17.11 + Math.floor(f / 12) * 0.05).toFixed(2)}{" "}
            <span style={{ fontSize: 41 }}>NTU</span>
          </div>
          <div
            style={{
              color: i ? orange : lime,
              fontSize: 46,
              letterSpacing: -1,
            }}
          >
            {i ? Math.floor(f / 30) + 7 + "s since update" : "Sampling"}
          </div>
        </Lift>
      ))}
      <Note delay={60} style={pos(125, 913)}>
        The reading changes locally. The dashboard never receives it.
      </Note>
    </AbsoluteFill>
  );
}
function Route() {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ padding: "118px 125px" }}>
      <Kicker color={lime}>02 / Simulated delivery path</Kicker>
      <Head style={{ marginTop: 38, fontSize: 95 }}>
        A single word breaks the link.
      </Head>
      <svg width="1920" height="600" style={pos(0, 344)}>
        <path
          d="M265 270H1650"
          stroke="#395062"
          strokeWidth="7"
          strokeDasharray="18 18"
        />
        {[0, 1, 2].map((i) => (
          <circle
            key={i}
            cx={300 + ((f * 8 + 205 * i) % 610)}
            cy="270"
            r="15"
            fill={lime}
          />
        ))}
        <circle cx="960" cy="270" r="51" fill={orange} />
        <path
          d="M938 248l44 44m0 -44l-44 44"
          stroke="#071825"
          strokeWidth="11"
        />
      </svg>
      {["Publisher", "Subscriber"].map((v, i) => (
        <Lift
          key={v}
          delay={12 + i * 9}
          style={{ ...pos(i ? 1130 : 130, 419), fontSize: 62 }}
        >
          {v}
          <div
            style={{
              marginTop: 54,
              width: 665,
              background: "#142f41",
              border: "2px solid " + (i ? orange : lime),
              font: "37px monospace",
              letterSpacing: 0,
              padding: "35px 23px",
              borderRadius: 18,
            }}
          >
            stations/01/turbidity
            {i ? <b style={{ color: orange }}>-old</b> : null}
          </div>
        </Lift>
      ))}
      <Note delay={52} style={pos(125, 859)}>
        FieldFix spots the outdated subscription topic.
      </Note>
    </AbsoluteFill>
  );
}
function Repair() {
  const f = useCurrentFrame(),
    done = f >= 79;
  return (
    <AbsoluteFill
      style={{
        background: "#d9f9eb",
        color: "#0b2733",
        padding: "122px 129px",
      }}
    >
      <Kicker color="#146447">03 / Technician approval</Kicker>
      <Head style={{ marginTop: 39 }}>Review the exact change.</Head>
      <Lift
        delay={14}
        style={{
          font: "64px monospace",
          letterSpacing: -2,
          marginTop: 95,
          lineHeight: 1.8,
        }}
      >
        <div
          style={{
            color: "#96452e",
            textDecoration: done ? "line-through" : "none",
          }}
        >
          − stations/01/turbidity-old
        </div>
        <div style={{ color: "#056e46" }}>+ stations/01/turbidity</div>
      </Lift>
      <div
        style={{
          ...pos(130, 762),
          background: done ? "#086746" : "#071825",
          color: "white",
          fontSize: 48,
          letterSpacing: -1,
          padding: "30px 52px",
          borderRadius: 80,
          scale: String(1 - 0.07 * Math.exp(-(((f - 77) / 4) ** 2))),
        }}
      >
        {done ? "Change approved ✓" : "Approve repair"}
      </div>
      <div
        style={{
          ...pos(
            472 + (1 - ease(f, 32, 76)) * 680,
            835 - (1 - ease(f, 32, 76)) * 190,
          ),
          fontSize: 65,
          opacity: 1 - ease(f, 85, 95),
        }}
      >
        ➤
      </div>
    </AbsoluteFill>
  );
}
function Verify() {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ padding: "124px 125px" }}>
      <Kicker color={lime}>04 / Simulated station</Kicker>
      <Head style={{ marginTop: 42, fontSize: 93 }}>
        Wait for fresh readings.
      </Head>
      <Lift
        style={{
          ...pos(127, 364),
          width: 1050,
          height: 592,
          overflow: "hidden",
          borderRadius: 24,
        }}
      >
        <Picture file="fieldfix-desktop.png" style={{ width: "100%" }} />
      </Lift>
      <div style={pos(1280, 400)}>
        {[1, 2, 3].map((i) => (
          <Lift
            key={i}
            delay={i * 23}
            style={{ fontSize: 51, marginBottom: 40, letterSpacing: -1 }}
          >
            <span style={{ color: lime }}>✓</span> Sample {i} received
          </Lift>
        ))}
        <div
          style={{
            marginTop: 60,
            color: lime,
            fontSize: 57,
            opacity: ease(f, 90, 105),
          }}
        >
          Recovery verified
        </div>
      </div>
    </AbsoluteFill>
  );
}
export function FieldFixFilm() {
  return (
    <Film score="F" color={lime} background="#071825">
      <Sequence name="Frozen dashboard" durationInFrames={120}>
        <Trace />
      </Sequence>
      <Sequence name="Compare samples" from={120} durationInFrames={180}>
        <Evidence />
      </Sequence>
      <Sequence name="Trace the mismatch" from={300} durationInFrames={180}>
        <Route />
      </Sequence>
      <Sequence name="Approve the repair" from={480} durationInFrames={150}>
        <Repair />
      </Sequence>
      <Sequence name="Three fresh samples" from={630} durationInFrames={150}>
        <Verify />
      </Sequence>
      <Sequence name="Signal restored" from={780} durationInFrames={120}>
        <Trace fixed />
      </Sequence>
    </Film>
  );
}
export const FieldFixComposition = () => (
  <Composition
    id="FieldFix"
    component={FieldFixFilm}
    durationInFrames={900}
    fps={30}
    width={1920}
    height={1080}
  />
);
