import {
  AbsoluteFill,
  Audio,
  Composition,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";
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

const navy = "#073446",
  teal = "#057366",
  mint = "#9cf3c9",
  gold = "#ffcd74",
  paper = "#f4fbef";

// A wave travels from the shoulder to the tail while the head stays steady.
function Fish({
  x,
  y,
  angle,
  size,
  phase,
}: {
  x: number;
  y: number;
  angle: number;
  size: number;
  phase: number;
}) {
  const t = useCurrentFrame() * 0.16 + phase;
  const bend = Math.sin(t) * 23,
    tail = Math.sin(t - 0.95) * 46;
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${size})`}>
      <path
        d={`M-108 ${bend - 10} Q-150 ${tail - 15} -187 ${tail - 55} Q-202 ${tail} -187 ${tail + 55} Q-148 ${tail + 14} -108 ${bend + 10}Z`}
        fill="#ffae53"
      />
      {[-1, 1].map((side) => (
        <path
          key={side}
          d="M35 29Q10 94 -58 88L-9 26Z"
          transform={
            "scale(1 " + side + ") rotate(" + (6 * Math.sin(t) + 3) + ")"
          }
          fill="#fda350"
        />
      ))}
      <path
        d={`M143 0C123 -62 20 -77 -68 ${bend * 0.42 - 28} Q-99 ${bend - 13} -127 ${bend - 10} L-127 ${bend + 10}Q-99 ${bend + 13} -68 ${bend * 0.42 + 28}C20 77 123 62 143 0Z`}
        fill="url(#scales)"
      />
      <path
        d={`M63 0 Q-10 0 -120 ${bend}`}
        stroke="#cd7629"
        strokeWidth="7"
        fill="none"
        opacity=".6"
      />
      {[-1, 1].map((side) => (
        <g key={side}>
          <circle cx="100" cy={side * 26} r="9" fill="#52362b" />
          <circle cx="103" cy={side * 25} r="3" fill="white" />
        </g>
      ))}
    </g>
  );
}
function Pond({ closing = false }: { closing?: boolean }) {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(circle at 78% 48%,#107a74,#054458 44%,#052939 80%)",
      }}
    >
      <svg width="1920" height="1080">
        <defs>
          <linearGradient id="scales" x2="0" y2="1">
            <stop stopColor="#ed9541" />
            <stop offset=".5" stopColor="#ffe191" />
            <stop offset="1" stopColor="#f5a44a" />
          </linearGradient>
        </defs>
        {[0, 1, 2, 3, 4].map((i) => {
          const p = ((f + 38 * i) % 190) / 190;
          return (
            <circle
              key={i}
              cx="1410"
              cy="540"
              r={55 + 620 * p}
              stroke="#9dffdc"
              strokeWidth="3"
              fill="none"
              opacity={0.43 * (1 - p)}
            />
          );
        })}
        {[
          [1690, 70, 190],
          [1860, 318, 135],
          [1060, 1047, 161],
          [1230, 930, 89],
          [1875, 980, 215],
          [935, 52, 85],
        ].map(([x, y, r], i) => (
          <g
            key={x}
            transform={`translate(${x} ${y + 8 * Math.sin(f * 0.04 + i)}) rotate(${i * 71 + f * 0.055}) scale(${r / 100})`}
          >
            <path
              d="M0 0L90 -43A100 100 0 1 0 100 0Z"
              fill={i % 2 ? "#44b797" : "#209078"}
            />
            {[1, 2, 3, 4, 5, 6].map((j) => (
              <path
                key={j}
                d="M0 0H86"
                stroke="#bafaaa"
                opacity=".29"
                strokeWidth="2"
                transform={"rotate(" + j * 48 + ")"}
              />
            ))}
          </g>
        ))}
        {[0, 1, 2].map((i) => {
          const t = f * 0.009 + i * 2.094 + (closing ? 1.5 : 0),
            r = [289, 215, 307][i];
          return (
            <Fish
              key={i}
              x={1410 + r * Math.cos(t)}
              y={540 + r * Math.sin(t)}
              angle={90 + (t * 180) / Math.PI}
              size={[1.05, 0.7, 0.9][i]}
              phase={i * 2}
            />
          );
        })}
      </svg>
      <div style={pos(115, 286)}>
        <Kicker color={mint}>
          {closing
            ? "Your daily pond notebook"
            : "PondWise   /   Morning rounds"}
        </Kicker>
        <Head style={{ fontSize: closing ? 164 : 120, marginTop: 42 }}>
          {closing ? (
            "PondWise"
          ) : (
            <>
              Did we feed
              <br />
              the <span style={{ color: gold }}>tilapia?</span>
            </>
          )}
        </Head>
        <Note style={{ marginTop: 38, fontSize: 47 }}>
          {closing
            ? "Start your first pond log."
            : "Check the log before the next feeding."}
        </Note>
      </div>
    </AbsoluteFill>
  );
}
function Overview() {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{ background: paper, color: navy, padding: "74px 120px" }}
    >
      <Kicker color={teal}>PondWise / Demo workspace</Kicker>
      <Head style={{ fontSize: 89, marginTop: 24 }}>
        Today at <span style={{ color: teal }}>Tilapia pond.</span>
      </Head>
      <Lift
        delay={7}
        style={{
          ...pos(116, 294),
          width: 1688,
          height: 716,
          borderRadius: 28,
          overflow: "hidden",
          boxShadow: "0 20px 48px #05343229",
        }}
      >
        <Picture
          file="pondwise-desktop.png"
          style={{
            width: "100%",
            transformOrigin: "19% 29%",
            scale: String(1 + 0.85 * ease(f, 47, 138)),
          }}
        />
      </Lift>
    </AbsoluteFill>
  );
}
function Feed() {
  const f = useCurrentFrame(),
    p = ease(f, 12, 99);
  return (
    <AbsoluteFill style={{ background: "#ffefcc", color: navy }}>
      <div style={pos(126, 204)}>
        <Kicker color={teal}>Morning feeding</Kicker>
        <Head style={{ marginTop: 44 }}>Feed logged.</Head>
        <div
          style={{
            fontSize: 189,
            letterSpacing: -10,
            color: teal,
            fontVariantNumeric: "tabular-nums",
            marginTop: 38,
          }}
        >
          {(3.2 * p).toFixed(2)}{" "}
          <span style={{ fontSize: 97, letterSpacing: -4 }}>kg</span>
        </div>
        <Note delay={70}>See how much went into the pond.</Note>
      </div>
      <svg width="1920" height="1080">
        <defs>
          <clipPath id="hopper">
            <path d="M1096 263H1744L1664 811H1176Z" />
          </clipPath>
        </defs>
        <ellipse cx="1420" cy="871" rx="334" ry="33" fill="#bb86432e" />
        <path d="M1096 263H1744L1664 811H1176Z" fill="#fffaf1" />
        <g clipPath="url(#hopper)">
          {Array.from({ length: 132 }, (_, i) => {
            const row = Math.floor(i / 12),
              x = 1111 + (i % 12) * 55 + (row % 2) * 26,
              y = 792 - row * 39;
            return (
              <ellipse
                key={i}
                cx={x}
                cy={
                  y -
                  (1 -
                    ease(
                      f,
                      6 + row * 6 + ((i * 11) % 14),
                      23 + row * 6 + ((i * 11) % 14),
                    )) *
                    950
                }
                rx="27"
                ry="22"
                fill={["#9d4924", "#cc7733", "#f49a43", "#c46021"][i % 4]}
              />
            );
          })}
        </g>
        <path
          d="M1096 263H1744L1664 811H1176Z"
          stroke={navy}
          strokeWidth="14"
          strokeLinejoin="round"
          fill="none"
        />
        <rect x="1061" y="223" width="718" height="64" rx="24" fill={teal} />
        <rect x="1287" y="406" width="266" height="196" rx="35" fill={navy} />
        <path
          d="M1340 503Q1404 418 1480 503Q1404 588 1340 503L1317 540V466Z"
          fill={mint}
        />
        <circle cx="1444" cy="497" r="7" fill={navy} />
      </svg>
    </AbsoluteFill>
  );
}
function Water() {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#e1f8ff", color: navy }}>
      <svg width="1920" height="1080" style={pos(0, 0)}>
        {[0, 1, 2].map((i) => {
          const y = 679 + i * 67 + 26 * Math.sin(f * 0.047 + i);
          return (
            <path
              key={i}
              d={`M0 ${y}q230 -97 480 0t480 0t480 0t480 0V1080H0Z`}
              fill={["#97e2db", "#3ebdb4", "#087477"][i]}
            />
          );
        })}
        {Array.from({ length: 14 }, (_, i) => (
          <circle
            key={i}
            cx={(i * 343) % 1900}
            cy={1090 - ((i * 133 + f * 1.65) % 260)}
            r={6 + (i % 4) * 5}
            stroke="#ffffff66"
            strokeWidth="3"
            fill="none"
          />
        ))}
      </svg>
      <div style={pos(123, 122)}>
        <Kicker color={teal}>Water check / Demo readings</Kicker>
        <Head style={{ marginTop: 35 }}>Record what you measure.</Head>
      </div>
      {["Water pH", "Temperature"].map((s, i) => (
        <Lift
          key={s}
          delay={18 + i * 25}
          style={{
            ...pos(143 + i * 895, 387),
            fontSize: 47,
            letterSpacing: -1,
          }}
        >
          {s}
          <div style={{ fontSize: 154, color: teal, letterSpacing: -7 }}>
            {i ? "28 °C" : "7.2"}
          </div>
        </Lift>
      ))}
      <Note
        delay={59}
        style={{ ...pos(125, 896), color: "white", fontSize: 50 }}
      >
        Look back at past checks in the pond history.
      </Note>
    </AbsoluteFill>
  );
}
function Task() {
  const f = useCurrentFrame(),
    done = f >= 89;
  return (
    <AbsoluteFill style={{ background: navy }}>
      <Lift style={pos(265, 88)}>
        <Phone file="pondwise-mobile.png" />
      </Lift>
      <div style={pos(845, 222)}>
        <Kicker color={mint}>Daily tasks</Kicker>
        <Head style={{ marginTop: 38, fontSize: 104 }}>One last check.</Head>
        <Lift
          delay={19}
          style={{
            marginTop: 72,
            background: done ? mint : paper,
            color: navy,
            width: 852,
            borderRadius: 34,
            padding: "42px 45px",
            fontSize: 52,
            letterSpacing: -2,
            display: "flex",
            alignItems: "center",
            gap: 32,
          }}
        >
          <div
            style={{
              border: "5px solid " + teal,
              borderRadius: 17,
              width: 64,
              height: 64,
              textAlign: "center",
              color: teal,
            }}
          >
            {done ? "✓" : ""}
          </div>
          Observe fish appetite
        </Lift>
        <Note delay={48} style={{ marginTop: 59 }}>
          Your records stay in this browser.
        </Note>
      </div>
      <Sequence from={89}>
        <Audio src={staticFile("audio/sfx-ding.wav")} volume={0.2} />
      </Sequence>
    </AbsoluteFill>
  );
}
export function PondWiseFilm() {
  return (
    <Film score="W" color={mint} background={navy}>
      <Sequence name="Morning rounds" durationInFrames={120}>
        <Pond />
      </Sequence>
      <Sequence name="Open the pond notebook" from={120} durationInFrames={180}>
        <Overview />
      </Sequence>
      <Sequence name="Morning feeding" from={300} durationInFrames={180}>
        <Feed />
      </Sequence>
      <Sequence name="Measure the water" from={480} durationInFrames={150}>
        <Water />
      </Sequence>
      <Sequence name="Finish the inspection" from={630} durationInFrames={150}>
        <Task />
      </Sequence>
      <Sequence name="Start a pond log" from={780} durationInFrames={120}>
        <Pond closing />
      </Sequence>
    </Film>
  );
}
export const PondWiseComposition = () => (
  <Composition
    id="PondWise"
    component={PondWiseFilm}
    durationInFrames={900}
    fps={30}
    width={1920}
    height={1080}
  />
);
