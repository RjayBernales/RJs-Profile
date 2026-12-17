import {
  AbsoluteFill,
  Composition,
  interpolate,
  Easing,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";

const ease = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
  easing: Easing.bezier(0.2, 0.72, 0.25, 1),
} as const;
const tau = Math.PI * 2;

// Petals curl inward in successive whorls. Each layer has a different phase.
function Bloom() {
  const f = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const angle = (f / durationInFrames) * tau;
  const size = 0.97 + 0.05 * Math.sin(angle);
  return (
    <svg
      width="1440"
      height="810"
      viewBox="0 0 1440 810"
      style={{ position: "absolute" }}
    >
      <defs>
        <linearGradient
          id="petal"
          x1="0"
          y1="1"
          x2=".34"
          y2="0"
          gradientUnits="objectBoundingBox"
        >
          <stop stopColor="#160d36" />
          <stop offset=".38" stopColor="#552769" />
          <stop offset=".78" stopColor="#ef6280" />
          <stop offset="1" stopColor="#ffcb81" />
        </linearGradient>
        <radialGradient id="seed">
          <stop stopColor="#fff7ad" />
          <stop offset=".35" stopColor="#ffab31" />
          <stop offset="1" stopColor="#d42d4a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g
        transform={`translate(1124 397) rotate(${12 * Math.sin(angle)}) scale(${size})`}
      >
        {Array.from({ length: 8 }, (_, layer) => {
          const count = 29 - layer * 2;
          const radius = 475 - layer * 56;
          return (
            <g
              key={layer}
              transform={`rotate(${layer * 19 + Math.sin(angle * 2 + layer * 0.65) * 5})`}
            >
              {Array.from({ length: count }, (_, i) => {
                const length =
                  radius * (0.97 + 0.04 * Math.sin(i * 2.6 + angle * 2));
                const w = length * (0.19 + layer * 0.014);
                return (
                  <g
                    key={i}
                    transform={`rotate(${(i * 360) / count}) scale(${w / 100} ${length / 400})`}
                  >
                    <path
                      d="M0 0 C-88 -190 -101 -351 -16 -400 C43 -405 145 -234 0 0"
                      fill="url(#petal)"
                      stroke="#ffbb9977"
                      strokeWidth="1.8"
                    />
                    <path
                      d="M-16 -398 Q80 -249 0 -16 Q42 -239 -16 -398"
                      fill="#430840"
                      opacity=".43"
                    />
                    <path
                      d="M-16 -395 Q-71 -346 -20 -145"
                      fill="none"
                      stroke="#ffefa644"
                      strokeWidth="2"
                    />
                  </g>
                );
              })}
            </g>
          );
        })}
        <circle r="91" fill="url(#seed)" />
        {Array.from({ length: 104 }, (_, i) => (
          <circle
            key={i}
            cx={Math.cos(i * 2.4) * Math.sqrt(i) * 5.6}
            cy={Math.sin(i * 2.4) * Math.sqrt(i) * 5.6}
            r={2 + (i % 4)}
            fill={i % 3 ? "#ffca4f" : "#fff4ae"}
          />
        ))}
      </g>
    </svg>
  );
}

function Signal() {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;
  return (
    <svg
      viewBox="0 0 650 570"
      style={{ position: "absolute", width: 650, right: 65, top: 115 }}
    >
      <rect
        x="5"
        y="5"
        width="640"
        height="560"
        rx="44"
        fill="#16132b"
        stroke="#806dab"
      />
      <text x="50" y="85" fill="#ebdfff" fontSize="36">
        Greenhouse light
      </text>
      {[155, 235, 315, 395, 475].map((y) => (
        <path key={y} d={`M50 ${y}h550`} stroke="#77698b66" />
      ))}
      <path
        d="M50 235H600"
        stroke="#ff9168"
        strokeDasharray="10 8"
        strokeWidth={3}
      />
      <path
        d="M50 417 Q95 392 145 413 T256 402 C327 399 340 435 377 360 S426 126 470 146 S561 175 601 125"
        fill="none"
        stroke="#79e6df"
        strokeWidth="9"
        strokeLinecap="round"
        pathLength="1"
        strokeDasharray="1"
        strokeDashoffset={interpolate(t, [0.3, 3], [1, 0], ease)}
      />
      <g opacity={interpolate(t, [1.2, 1.55], [0, 1], ease)}>
        <circle cx="414" cy="235" r="13" fill="#ff9c60" />
        <circle
          cx="414"
          cy="235"
          r={24 + 40 * ((t * 1.4) % 1)}
          fill="none"
          stroke="#ff9c60"
          strokeWidth={4}
          opacity={1 - ((t * 1.4) % 1)}
        />
      </g>
    </svg>
  );
}

function Alert() {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div
      style={{
        position: "absolute",
        right: 98,
        top: 148,
        width: 480,
        height: 790,
        border: "8px solid #655879",
        borderRadius: 73,
        background: "linear-gradient(160deg,#2f244c,#130e22)",
        textAlign: "center",
        paddingTop: 83,
        boxShadow: "0 20px 120px #5c378884",
        translate: "0 " + interpolate(f, [0, fps], [120, 0], ease) + "px",
      }}
    >
      <div
        style={{
          width: 125,
          height: 30,
          background: "#0b0814",
          borderRadius: 35,
          margin: "-58px auto 72px",
        }}
      />
      <div style={{ fontSize: 102, letterSpacing: -5 }}>20:14</div>
      <div
        style={{
          margin: 22,
          padding: 30,
          borderRadius: 36,
          background: "#faf3ff20",
          border: "1px solid #ffffff35",
          textAlign: "left",
          fontSize: 34,
          opacity: interpolate(f, [0.45 * fps, 0.85 * fps], [0, 1], ease),
          translate:
            "0 " +
            interpolate(f, [0.45 * fps, 1.2 * fps], [-46, 0], ease) +
            "px",
        }}
      >
        <b style={{ color: "#ffb980" }}>LPMAS</b>
        <p style={{ margin: "16px 0 0" }}>
          Greenhouse 01
          <br />
          Light above the night limit.
        </p>
      </div>
    </div>
  );
}

function Campaign({
  scene,
}: {
  scene: "opening" | "monitor" | "notify" | "brand";
}) {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const details = {
    opening: [
      "Protect the",
      "dark hours.",
      "Light monitoring for flower growers",
    ],
    monitor: [
      "Spot a light",
      "spike early.",
      "Follow each sensor in real time.",
    ],
    notify: ["Reach the", "right team.", "Send alerts by SMS and email."],
    brand: ["LPMAS", "", "Light Pollution Monitoring and Alert System"],
  }[scene];
  return (
    <AbsoluteFill
      style={{
        background:
          scene === "monitor" || scene === "notify"
            ? "radial-gradient(ellipse at 80% 60%,#30234b,#0e0c19 68%)"
            : "linear-gradient(90deg,#100b1d 15%,#100b1dee 38%,transparent 74%)",
      }}
    >
      {scene === "monitor" && <Signal />}
      {scene === "notify" && <Alert />}
      <div
        style={{
          position: "absolute",
          left: 88,
          top: 0,
          bottom: 0,
          display: "flex",
          justifyContent: "center",
          flexDirection: "column",
          translate:
            "0 " +
            interpolate(
              f,
              [0, 0.85 * fps],
              [scene === "opening" ? 0 : 38, 0],
              ease,
            ) +
            "px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 18,
            fontSize: 36,
            fontWeight: 700,
            marginBottom: 40,
            letterSpacing: 3,
            color: "#ffd7a4",
          }}
        >
          <svg width="60" height="60" viewBox="-30 -30 60 60">
            {Array.from({ length: 8 }, (_, i) => (
              <ellipse
                key={i}
                rx="5"
                ry="12"
                cy="-16"
                fill="#ffad76"
                transform={`rotate(${i * 45 + f * 0.35})`}
              />
            ))}
          </svg>
          {scene === "brand" ? "" : "LPMAS"}
        </div>
        <div
          style={{
            fontSize: scene === "brand" ? 164 : 112,
            lineHeight: 1.04,
            fontWeight: 700,
            letterSpacing: -5,
          }}
        >
          {details[0]}
          {details[1] && (
            <>
              <br />
              <span style={{ color: "#ffb585" }}>{details[1]}</span>
            </>
          )}
        </div>
        <div
          style={{
            fontSize: 42,
            lineHeight: 1.26,
            maxWidth: 660,
            color: "#eee5fb",
            marginTop: 34,
          }}
        >
          {details[2]}
        </div>
      </div>
    </AbsoluteFill>
  );
}

function Film() {
  const { fps } = useVideoConfig();
  const blend = Math.round(fps * 0.5);
  return (
    <AbsoluteFill
      style={{
        background: "#130d21",
        color: "#fff8eb",
        fontFamily: "Arial,sans-serif",
      }}
    >
      <Bloom />
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={4 * fps + blend}>
          <Campaign scene="opening" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: blend })}
        />
        <TransitionSeries.Sequence durationInFrames={4 * fps + blend}>
          <Campaign scene="monitor" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: blend })}
        />
        <TransitionSeries.Sequence durationInFrames={4 * fps + blend}>
          <Campaign scene="notify" />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: blend })}
        />
        <TransitionSeries.Sequence durationInFrames={4 * fps}>
          <Campaign scene="brand" />
        </TransitionSeries.Sequence>
      </TransitionSeries>
    </AbsoluteFill>
  );
}
export const MyComposition = () => (
  <Composition
    id="LPMAS"
    component={Film}
    durationInFrames={480}
    fps={30}
    width={1440}
    height={810}
  />
);
