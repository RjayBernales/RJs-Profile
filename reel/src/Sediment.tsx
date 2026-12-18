import { AbsoluteFill, Composition, useCurrentFrame } from "remotion";
import { Kicker, Head, Lift, Note, ease, pos } from "./Film";
import { Spot, Route, Photo, Sound } from "./Spot";
const sea = "#0b2238",
  cyan = "#77e6ff",
  amber = "#ffbf54";
const mono = { fontFamily: "monospace", letterSpacing: 0 };
function River({ end = false }: { end?: boolean }) {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "linear-gradient(#071627,#134162)" }}>
      <svg width="1920" height="1080" style={pos(0, 0)}>
        <defs>
          <linearGradient id="water" x2="0" y2="1">
            <stop stopColor="#1b98b6" />
            <stop offset="1" stopColor="#072640" />
          </linearGradient>
        </defs>
        <circle cx="1510" cy="314" r="157" fill={amber} />
        <path
          d="M0 780L745 563L985 644L1329 372L1520 525L1750 302L1920 447V900H0"
          fill="#205375"
        />
        <path d="M0 793L1224 575L1470 640L1920 494V900H0" fill="#092337" />
        <g
          transform={
            "translate(1440 " +
            (738 + 11 * Math.sin(f * 0.092)) +
            ") rotate(" +
            3 * Math.cos(f * 0.092) +
            ")"
          }
        >
          {[1, 2, 3].map((i) => (
            <circle
              key={i}
              cy="-367"
              r={40 + ((f * 2 + i * 80) % 240)}
              stroke={cyan}
              fill="none"
              strokeWidth="3"
              opacity={0.84 - ((f * 2 + i * 80) % 240) / 300}
            />
          ))}
          <path d="M0 9V-361M-107 -106H110" stroke="#c8f2ef" strokeWidth="13" />
          <rect
            x="-103"
            y="-178"
            width="206"
            height="200"
            fill="#ffb333"
            rx="46"
          />
          <path d="M-102 -107h204v52h-204Z" fill="white" />
          <path
            d="M-128 -311H86L128 -233H-86Z"
            fill="#284f76"
            stroke="white"
            strokeWidth="6"
          />
          <path
            d="M-80 -311l42 78m6-78l42 78m6-78l42 78m6-78l42 78M-106 -272H104"
            stroke="#a6ecff"
            strokeWidth="3"
          />
          <circle cy="-367" r="15" fill={cyan} />
        </g>
        {Array.from({ length: 12 }, (_, i) => (
          <path
            key={i}
            d={
              "M0 " +
              (739 + i * 32 + 16 * Math.sin(f * 0.092 + i * 0.3)) +
              "q120 -36 240 0" +
              "t240 0".repeat(7) +
              "V1200H0Z"
            }
            fill={i ? "none" : "url(#water)"}
            stroke={cyan}
            strokeOpacity={i ? 0.23 : 0.9}
            strokeWidth="3"
          />
        ))}
      </svg>
      <div style={pos(112, 186)}>
        <Kicker color={cyan}>
          {end
            ? "River monitoring prototype"
            : "Smart SedimentSense   /   Buoy network"}
        </Kicker>
        <Head style={{ marginTop: 51, fontSize: end ? 110 : 116 }}>
          {end ? (
            <>
              Smart
              <br />
              SedimentSense
            </>
          ) : (
            <>
              What’s moving
              <br />
              beneath the river?
            </>
          )}
        </Head>
        <Note style={{ marginTop: 42 }}>
          {end
            ? "Follow the flow. Spot the change."
            : "Track water movement and sediment together."}
        </Note>
      </div>
    </AbsoluteFill>
  );
}
function Blueprint() {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div style={pos(116, 217)}>
        <Kicker color={cyan}>Buoy design</Kicker>
        <Head style={{ marginTop: 44 }}>
          A closer look
          <br />
          at the buoy.
        </Head>
        <Note style={{ marginTop: 47 }}>
          Solar panel above the surface.
          <br />
          Sensor assembly below.
        </Note>
      </div>
      <Photo
        name="sedimentsense buoy blueprint.jpg"
        zoom={0}
        style={{ ...pos(912, 65), width: 950, height: 950, borderRadius: 15 }}
      />
      <svg width="1920" height="1080" style={pos(0, 0)}>
        {[
          [1370, 204],
          [1380, 828],
        ].map(([x, y], i) => (
          <g key={x} opacity={ease(f, 16 + 64 * i, 34 + 64 * i)}>
            <circle
              cx={x}
              cy={y}
              r={105 + 6 * Math.cos(f * 0.09)}
              stroke={amber}
              strokeWidth="5"
              fill="#ffc05814"
            />
            <Route
              path={`M${x - 104} ${y}h-230`}
              color={amber}
              delay={24 + 64 * i}
              duration={19}
              width={4}
            />
          </g>
        ))}
      </svg>
    </AbsoluteFill>
  );
}
function Stations() {
  const f = useCurrentFrame();
  const points = [
    [1273, 250],
    [1090, 515],
    [719, 738],
  ];
  return (
    <AbsoluteFill style={{ background: "#e5f4ef", color: sea }}>
      <svg width="1920" height="1080" style={pos(0, 0)}>
        <path
          d="M1540 -60C1475 137 1215 54 1273 250S1230 430 1090 515S957 798 719 738S490 1044 189 1110"
          stroke="#a2daca"
          strokeWidth="329"
          fill="none"
        />
        <path
          d="M1540 -60C1475 137 1215 54 1273 250S1230 430 1090 515S957 798 719 738S490 1044 189 1110"
          stroke="#1387aa"
          strokeWidth="150"
          fill="none"
        />
        {points.map(([x, y], i) => (
          <g key={i} opacity={ease(f, 11 + 19 * i, 27 + 19 * i)}>
            <circle
              cx={x}
              cy={y}
              r={47 + ((f + i * 25) % 55)}
              fill="none"
              stroke={sea}
              strokeWidth="3"
              opacity={1 - ((f + i * 25) % 55) / 55}
            />
            <circle
              cx={x}
              cy={y}
              r="29"
              fill={i === 1 ? amber : sea}
              stroke="white"
              strokeWidth="8"
            />
            <text
              x={x + 142}
              y={y + 13}
              fontSize="43"
              fill={sea}
              letterSpacing="-1"
            >
              Buoy 0{3 - i}
            </text>
          </g>
        ))}
      </svg>
      <div style={pos(107, 123)}>
        <Kicker color={sea}>Simulated network</Kicker>
        <Head style={{ marginTop: 39, fontSize: 97 }}>
          One river.
          <br />
          Three stations.
        </Head>
        <Note style={{ marginTop: 43 }}>
          Select a buoy to see
          <br />
          its readings.
        </Note>
      </div>
      <Lift
        delay={73}
        style={{
          ...pos(1155, 809),
          color: "white",
          background: sea,
          padding: "38px 51px",
          borderRadius: 15,
          fontSize: 43,
          letterSpacing: -1,
        }}
      >
        Buoy 02 · Sediment detected
      </Lift>
      <Sound at={74} />
    </AbsoluteFill>
  );
}
function Measurements() {
  return (
    <AbsoluteFill style={{ padding: "127px 124px" }}>
      <Kicker color={cyan}>Buoy 02 / Sample data</Kicker>
      <Head style={{ marginTop: 41, fontSize: 96 }}>
        Read the river at a glance.
      </Head>
      {["Flow velocity", "Water level", "Temperature"].map((s, i) => (
        <Lift
          key={s}
          delay={11 + i * 19}
          style={{
            ...pos(125 + i * 569, 432),
            width: 515,
            borderTop: "3px solid " + cyan,
            paddingTop: 43,
          }}
        >
          <div style={{ fontSize: 48, letterSpacing: -1 }}>{s}</div>
          <div style={{ marginTop: 44, color: cyan, fontSize: 107 }}>
            {["1.8 m/s", "0.95 m", "27.4 °C"][i]}
          </div>
        </Lift>
      ))}
      <Note delay={62} style={{ ...pos(125, 877), color: amber }}>
        Sediment is present even at this lower flow rate.
      </Note>
    </AbsoluteFill>
  );
}
function Alert() {
  const f = useCurrentFrame(),
    p = ease(f, 15, 104),
    alert = p > 0.5;
  return (
    <AbsoluteFill style={{ padding: "110px 122px" }}>
      <Kicker color={cyan}>Flow change / Simulation</Kicker>
      <Head style={{ marginTop: 34, fontSize: 91 }}>
        See when the status changes.
      </Head>
      <svg width="1920" height="1080" style={pos(0, 0)}>
        {[0, 1, 2, 3, 4].map((i) => (
          <path
            key={i}
            d={"M126 " + (470 + i * 105) + "H1170"}
            stroke="#ffffff33"
            strokeWidth="2"
          />
        ))}
        <Route
          path="M126 800L272 775L354 812L463 764L537 771L648 672L747 693L886 506L1030 577L1168 453"
          color={cyan}
          width={11}
          duration={89}
        />
      </svg>
      <div style={{ ...pos(1254, 491), width: 600, ...mono }}>
        <div style={{ fontSize: 38 }}>Buoy 02</div>
        <div style={{ fontSize: 97, marginTop: 17 }}>
          {(1.8 + p * 0.4).toFixed(2)} m/s
        </div>
        <div
          style={{ fontSize: 49, marginTop: 33, color: alert ? amber : cyan }}
        >
          {alert ? "Warning" : "Normal"}
        </div>
        <div style={{ fontSize: 33, marginTop: 16 }}>Sediment present</div>
      </div>
      <Note delay={55} style={pos(121, 946)}>
        Review the change in the monitoring log.
      </Note>
      <Sound at={32} name="ding" />
    </AbsoluteFill>
  );
}
function BuoyFilm() {
  return (
    <Spot
      score="Buoy"
      color={cyan}
      bg={sea}
      ink="#f3fafc"
      scenes={[
        ["River at dawn", <River />],
        ["Inside the buoy", <Blueprint />],
        ["River network", <Stations />],
        ["Buoy readings", <Measurements />],
        ["Status change", <Alert />],
        ["Smart SedimentSense", <River end />],
      ]}
    />
  );
}
export const BuoyComposition = () => (
  <Composition
    id="SmartSedimentSense"
    component={BuoyFilm}
    durationInFrames={900}
    fps={30}
    width={1920}
    height={1080}
  />
);
