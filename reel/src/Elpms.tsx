import { AbsoluteFill, Composition, Sequence, useCurrentFrame } from "remotion";
import {
  Film,
  Head,
  Kicker,
  Lift,
  Note,
  Phone,
  Picture,
  ease,
  pos,
} from "./Film";
const gold = "#ffcf72",
  mint = "#86efd1";
const readings = [
  ["BSBA Building", 117.6],
  ["NBSC Clinic", 54.1],
  ["NBSC Library", 35.3],
  ["ICS Laboratory", 33.6],
] as const;

function Campus({ end = false }: { end?: boolean }) {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{ background: "linear-gradient(#070f23,#203f5a 70%,#e79f66)" }}
    >
      <svg
        width="1920"
        height="1080"
        style={{
          transform: "scale(" + (1 + f * 0.00055) + ")",
          transformOrigin: "75% 80%",
        }}
      >
        <defs>
          <radialGradient id="moon">
            <stop stopColor="#ffedbd" stopOpacity=".55" />
            <stop offset="1" stopColor="#fff5ba" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="beam" x2="0" y2="1">
            <stop stopColor="#fff2a5" stopOpacity=".7" />
            <stop offset="1" stopColor="#ffc466" stopOpacity="0" />
          </linearGradient>
        </defs>
        {Array.from({ length: 84 }, (_, i) => (
          <circle
            key={i}
            cx={(i * 377) % 1920}
            cy={(i * 173) % 680}
            r={(i % 3) + 1}
            fill="white"
            opacity={0.4 + 0.3 * Math.sin(f * 0.04 + i)}
          />
        ))}
        <circle cx="1470" cy="310" r="360" fill="url(#moon)" />
        <circle cx="1470" cy="310" r="118" fill="#fff3c9" />
        <path
          fill="#152d42"
          d="M0 730L400 572 680 670 1120 470 1340 580 1630 440 1920 542V1080H0Z"
        />
        {[-60, 450, 980, 1490].map((x, i) => (
          <g
            key={x}
            transform={"translate(" + x + " " + [795, 735, 625, 710][i] + ")"}
          >
            <path fill="#071324" d="M0 0H545V480H0Z" />
            <path fill="#27465c" d="M0 0L70 -70H450L545 0Z" />
            {Array.from({ length: 32 }, (_, j) => (
              <rect
                key={j}
                x={32 + 60 * (j % 8)}
                y={32 + 63 * Math.floor(j / 8)}
                width="42"
                height="37"
                fill={(j + i) % 3 === 0 ? gold : "#274761"}
                opacity={0.25 + 0.68 * ease(f, i * 9, 15 + i * 9)}
              />
            ))}
          </g>
        ))}
        <rect y="975" width="1920" height="105" fill="#040b16" />
        {[230, 850, 1420, 1850].map((x, i) => (
          <g key={x} transform={"translate(" + x + " 720)"}>
            <path
              d="M0 300V30Q0 0 -30 0H-80"
              stroke="#040c16"
              strokeWidth="15"
              fill="none"
            />
            <g opacity={end ? 1 : ease(f, 12 + i * 10, 22 + i * 10)}>
              <path d="M-110 0H-54L115 310H-300Z" fill="url(#beam)" />
              <circle cx="-80" r="135" fill="url(#moon)" />
              <rect
                x="-114"
                y="-6"
                width="64"
                height="14"
                rx="7"
                fill="#fff4bd"
              />
            </g>
          </g>
        ))}
      </svg>
      <AbsoluteFill
        style={{
          background: "linear-gradient(90deg,#061020ed,transparent 80%)",
          padding: "194px 120px",
        }}
      >
        <Kicker color={gold}>
          {end ? "Campus light monitoring" : "ELPMS   /   NBSC"}
        </Kicker>
        <Head style={{ marginTop: 43, fontSize: end ? 180 : 114 }}>
          {end ? (
            "ELPMS"
          ) : (
            <>
              Which building
              <br />
              shines <span style={{ color: gold }}>brightest?</span>
            </>
          )}
        </Head>
        <Note>
          {end
            ? "See where to reduce light pollution."
            : "Take a walk across campus after dark."}
        </Note>
      </AbsoluteFill>
    </AbsoluteFill>
  );
}
function MapShot() {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ alignItems: "center", paddingTop: 76 }}>
      <Head style={{ fontSize: 85 }}>
        Six sensors. <span style={{ color: mint }}>One campus map.</span>
      </Head>
      <Lift
        delay={6}
        style={{
          ...pos(106, 224),
          width: 1708,
          height: 790,
          borderRadius: 30,
          overflow: "hidden",
          border: "2px solid #496175",
        }}
      >
        <Picture
          file="elpms-desktop.png"
          style={{
            width: "100%",
            transformOrigin: "34% 52%",
            scale: String(1 + 1.16 * ease(f, 60, 133)),
          }}
        />
      </Lift>
      <Lift
        delay={105}
        style={{
          ...pos(918, 443),
          background: "#081725",
          padding: "32px 42px",
          borderLeft: "8px solid " + gold,
          fontSize: 46,
          letterSpacing: -1,
        }}
      >
        BSBA Building <span style={{ color: gold }}>117.6 lux</span>
      </Lift>
    </AbsoluteFill>
  );
}
function Compare() {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ padding: "112px 145px" }}>
      <Kicker color={gold}>Sample readings / illuminance in lux</Kicker>
      <Head style={{ marginTop: 34, fontSize: 88 }}>
        One building stands out.
      </Head>
      <div style={{ marginTop: 95 }}>
        {readings.map(([name, v], i) => {
          const p = ease(f, 12 + i * 10, 78 + i * 10),
            color = i ? mint : gold;
          return (
            <Lift
              delay={i * 7}
              key={name}
              style={{
                display: "flex",
                alignItems: "center",
                height: 139,
                fontSize: 49,
                letterSpacing: -1,
              }}
            >
              <div style={{ width: 454 }}>{name}</div>
              <div
                style={{
                  width: 920,
                  height: 48,
                  background: "#ffffff0c",
                  borderRadius: 10,
                }}
              >
                <div
                  style={{
                    width: ((p * v) / 120) * 100 + "%",
                    height: "100%",
                    borderRadius: 10,
                    background:
                      "linear-gradient(90deg," + color + "55," + color + ")",
                  }}
                />
              </div>
              <div
                style={{
                  marginLeft: 48,
                  color,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {(v * p).toFixed(1)}
              </div>
            </Lift>
          );
        })}
      </div>
    </AbsoluteFill>
  );
}
function Pocket() {
  return (
    <AbsoluteFill
      style={{ background: "linear-gradient(110deg,#082032,#123e44)" }}
    >
      <Lift style={pos(250, 94)}>
        <Phone file="elpms-mobile.png" />
      </Lift>
      <div style={{ ...pos(873, 315), width: 925 }}>
        <Kicker color={mint}>On the ground</Kicker>
        <Head style={{ marginTop: 38 }}>
          Check the map
          <br />
          as you walk.
        </Head>
        <Note>
          See the light level at each sensor
          <br />
          from your phone.
        </Note>
      </div>
    </AbsoluteFill>
  );
}
function Report() {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ padding: "90px 110px" }}>
      <Head style={{ fontSize: 86 }}>
        Need the numbers <span style={{ color: gold }}>for a report?</span>
      </Head>
      <Note delay={10}>Request the campus data directly from the map.</Note>
      <Lift
        style={{
          ...pos(118, 345),
          width: 1684,
          height: 622,
          overflow: "hidden",
          borderRadius: 26,
        }}
      >
        <Picture
          file="elpms-desktop.png"
          style={{ position: "absolute", width: 3800, right: 0, top: 0 }}
        />
        <div
          style={{
            position: "absolute",
            right: 17,
            top: 133,
            width: 258,
            height: 106,
            border: "6px solid " + gold,
            borderRadius: 60,
            opacity: ease(f, 27, 50),
            scale: String(1 + 0.04 * Math.sin(f * 0.12)),
          }}
        />
      </Lift>
    </AbsoluteFill>
  );
}
export function ElpmsFilm() {
  return (
    <Film score="E" color={gold} background="#081725">
      <Sequence name="Night walk" durationInFrames={120}>
        <Campus />
      </Sequence>
      <Sequence name="Locate the sensors" from={120} durationInFrames={180}>
        <MapShot />
      </Sequence>
      <Sequence name="Compare readings" from={300} durationInFrames={180}>
        <Compare />
      </Sequence>
      <Sequence name="Mobile inspection" from={480} durationInFrames={150}>
        <Pocket />
      </Sequence>
      <Sequence name="Request data" from={630} durationInFrames={150}>
        <Report />
      </Sequence>
      <Sequence name="Campus lights" from={780} durationInFrames={120}>
        <Campus end />
      </Sequence>
    </Film>
  );
}
export const ElpmsComposition = () => (
  <Composition
    id="ELPMS"
    component={ElpmsFilm}
    durationInFrames={900}
    fps={30}
    width={1920}
    height={1080}
  />
);
