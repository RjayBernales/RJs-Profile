import { AbsoluteFill, Composition, useCurrentFrame } from "remotion";
import { Kicker, Lift, Head, Note, Picture, pos, ease } from "./Film";
import { Spot, Sound, Route } from "./Spot";
const bg = "#061e2a",
  mint = "#6fe5ba",
  sky = "#8de1f6",
  sand = "#ffcf76",
  cream = "#e9fff3";
function Coast({ end = false }: { end?: boolean }) {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(circle at 75% 56%,#197177,#072737 52%,#041827)",
      }}
    >
      <svg width="1920" height="1080" style={pos(0, 0)}>
        <defs>
          <linearGradient id="lagoon" x2="0" y2="1">
            <stop stopColor="#1b9790" />
            <stop offset="1" stopColor="#072939" />
          </linearGradient>
          <g id="mangrove">
            <path
              d="M-116 40 Q-73 -41 -27 -58L-14 -201L-123 -309L-3 -237L84 -367L19 -212L25 -86 Q68 -20 143 40L78 13L28 -22L48 45L-2 -13L-44 47L-24 -20Z"
              fill="#052d34"
            />
            {[-1, 1].map((side) => (
              <g key={side} transform={"scale(" + side + " 1)"}>
                {[0, 1, 2].map((j) => (
                  <path
                    key={j}
                    d={`M10 ${-138 + j * 31} Q${87 + j * 40} -74 ${120 + j * 43} 65`}
                    fill="none"
                    stroke="#052d34"
                    strokeWidth={12 - j * 2}
                  />
                ))}
              </g>
            ))}
            {[
              [0, -384, 105],
              [-112, -346, 99],
              [126, -342, 113],
              [206, -272, 64],
              [-204, -279, 73],
              [48, -294, 111],
              [-66, -282, 88],
            ].map(([x, y, r], i) => (
              <ellipse
                key={i}
                cx={x}
                cy={y}
                rx={r * 1.27}
                ry={r * 0.79}
                fill={
                  [
                    "#86d996",
                    "#56bd8a",
                    "#4dba85",
                    "#269975",
                    "#21997b",
                    "#138065",
                    "#0d725b",
                  ][i]
                }
              />
            ))}
          </g>
        </defs>
        <circle cx="1490" cy="429" r="303" fill={sand} />
        <path
          fill="#185969"
          d="M0 800L1150 605 1440 707 1860 501 1920 526V886H0Z"
        />
        {[0, 1, 2, 3].map((i) => (
          <use
            key={i}
            href="#mangrove"
            transform={
              "translate(" +
              [1020, 1825, 1660, 1378][i] +
              " 755) scale(" +
              [0.52, 0.74, 0.68, 1.07][i] +
              ")"
            }
          />
        ))}
        <rect y="769" width="1920" height="311" fill="url(#lagoon)" />
        {Array.from({ length: 105 }, (_, i) => (
          <path
            key={i}
            d={
              "M" +
              (((i * 197) % 1980) - 70 + 26 * Math.sin(f * 0.034 + i)) +
              " " +
              (776 + ((i * 73) % 310)) +
              "h" +
              (26 + 63 * (i % 4))
            }
            stroke={i % 4 ? sky : sand}
            strokeWidth={(i % 4) + 1}
            opacity=".29"
          />
        ))}
      </svg>
      <div style={pos(103, 218)}>
        <Kicker color={mint}>
          {end
            ? "Philippine blue carbon platform"
            : "BluCarb   /   Coastal ecosystems"}
        </Kicker>
        <Head style={{ fontSize: end ? 183 : 103, marginTop: 48 }}>
          {end ? (
            "BluCarb"
          ) : (
            <>
              How much carbon
              <br />
              does a <span style={{ color: mint }}>mangrove</span>
              <br />
              store?
            </>
          )}
        </Head>
        {end && (
          <Note style={{ marginTop: 38 }}>
            Explore the coast, site by site.
          </Note>
        )}
      </div>
    </AbsoluteFill>
  );
}
function Sites() {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ padding: "213px 110px" }}>
      <Kicker color={mint}>Philippines / Demo records</Kicker>
      <Head style={{ marginTop: 42 }}>
        Start with a<br />
        coastal site.
      </Head>
      <Note style={{ marginTop: 46 }}>
        Explore mangroves, seagrass
        <br />
        and seaweed in one place.
      </Note>
      <Lift
        style={{
          ...pos(1009, 80),
          width: 733,
          height: 911,
          overflow: "hidden",
          borderRadius: 32,
          border: "2px solid #4e6f75",
        }}
      >
        <Picture
          file="series/blucarb 1.jpeg"
          style={{ ...pos(-10, -462 - 34 * ease(f, 18, 133)), width: 3400 }}
        />
      </Lift>
    </AbsoluteFill>
  );
}
function Gulf() {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#d8f7ed", color: bg }}>
      <div
        style={{
          ...pos(105, 135),
          width: 811,
          height: 811,
          overflow: "hidden",
          borderRadius: "50%",
          boxShadow: "0 0 0 17px #a4e3d0",
        }}
      >
        <Picture
          file="series/blucarb 2.jpeg"
          style={{
            ...pos(-1556, -601),
            width: 3080,
            transformOrigin: "61.8% 58%",
            scale: String(1 + 0.09 * ease(f, 12, 145)),
          }}
        />
      </div>
      <div style={pos(1037, 233)}>
        <Kicker color="#136457">Sample site / Mangrove</Kicker>
        <Head style={{ marginTop: 37, fontSize: 111 }}>Davao Gulf</Head>
        <Lift
          delay={19}
          style={{
            color: "#087453",
            fontSize: 121,
            marginTop: 51,
            letterSpacing: -6,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {Math.round(2100 * ease(f, 26, 91)).toLocaleString("en-US")}{" "}
          <span style={{ fontSize: 68, letterSpacing: -2 }}>tCO₂e</span>
        </Lift>
        <Note delay={49} style={{ fontSize: 40 }}>
          Reported sequestration in tonnes
          <br />
          of carbon dioxide equivalent.
        </Note>
      </div>
    </AbsoluteFill>
  );
}
const rows = [
  ["Davao Gulf", 2100],
  ["Agusan Marsh", 1240],
  ["Tubbataha Reef", 890],
  ["Malampaya Sound", 540],
] as const;
function Compare() {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ padding: "106px 120px" }}>
      <Kicker color={mint}>Demo records / Tonnes of CO₂ equivalent</Kicker>
      <Head style={{ fontSize: 95, marginTop: 38 }}>
        Compare sites side by side.
      </Head>
      {rows.map(([s, v], i) => (
        <Lift
          delay={15 + i * 9}
          key={s}
          style={{
            ...pos(122, 396 + i * 144),
            display: "flex",
            alignItems: "center",
            fontSize: 49,
            letterSpacing: -1,
          }}
        >
          <div style={{ width: 502 }}>{s}</div>
          <div
            style={{
              width: 948,
              height: 53,
              background: "#ffffff0f",
              borderRadius: 7,
            }}
          >
            <div
              style={{
                width: ((948 * v) / 2100) * ease(f, 18 + i * 9, 77 + i * 9),
                height: 53,
                background: i === 0 ? mint : "#358ea0",
                borderRadius: 7,
              }}
            />
          </div>
          <div
            style={{
              width: 218,
              textAlign: "right",
              fontVariantNumeric: "tabular-nums",
              color: i === 0 ? mint : cream,
            }}
          >
            {v.toLocaleString("en-US")}
          </div>
        </Lift>
      ))}
    </AbsoluteFill>
  );
}
function Status() {
  return (
    <AbsoluteFill style={{ padding: "118px 128px" }}>
      <Kicker color={mint}>Site status / Sample records</Kicker>
      <Head style={{ marginTop: 46, fontSize: 99 }}>
        Which sites need review?
      </Head>
      {["Agusan Marsh", "Tubbataha Reef"].map((s, i) => (
        <Lift
          key={s}
          delay={15 + i * 20}
          style={{
            ...pos(130 + i * 862, 425),
            width: 795,
            padding: "53px 46px",
            background: "#0d3442",
            borderRadius: 28,
            boxSizing: "border-box",
          }}
        >
          <svg width="128" height="128" viewBox="0 0 128 128">
            <circle
              cx="64"
              cy="64"
              r="56"
              fill="none"
              stroke={i ? sand : mint}
              strokeWidth="7"
            />
            <Route
              path={i ? "M64 26V65L91 82" : "M33 61L56 86L97 41"}
              color={i ? sand : mint}
              delay={22 + i * 20}
              duration={27}
            />
          </svg>
          <div style={{ fontSize: 63, marginTop: 36, letterSpacing: -2 }}>
            {s}
          </div>
          <div
            style={{
              color: i ? sand : mint,
              fontSize: 48,
              letterSpacing: -1,
              marginTop: 23,
            }}
          >
            {i ? "Pending" : "Verified"}
          </div>
        </Lift>
      ))}
      <Sound name="ding" at={30} />
    </AbsoluteFill>
  );
}
function BlueFilm() {
  return (
    <Spot
      score="Blue"
      color={mint}
      bg={bg}
      ink={cream}
      scenes={[
        ["The mangrove coast", <Coast />],
        ["Pick a site", <Sites />],
        ["Davao Gulf", <Gulf />],
        ["Compare sequestration", <Compare />],
        ["Check status", <Status />],
        ["BluCarb", <Coast end />],
      ]}
    />
  );
}
export const BlueComposition = () => (
  <Composition
    id="BluCarb"
    component={BlueFilm}
    durationInFrames={900}
    fps={30}
    width={1920}
    height={1080}
  />
);
