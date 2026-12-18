import { AbsoluteFill, Composition, useCurrentFrame } from "remotion";
import { Head, Kicker, Lift, Note, ease, pos } from "./Film";
import { Spot, Sound, serif } from "./Spot";

const navy = "#081730",
  mint = "#afff97",
  cream = "#f9f6eb",
  blue = "#244ef0",
  muted = "#b5cced";
const mono = { fontFamily: "monospace", fontSize: 32, letterSpacing: 1 };
function Pages() {
  const f = useCurrentFrame();
  return (
    <svg style={pos(899, 0)} width={1040} height={1080} viewBox="0 0 1040 1080">
      <defs>
        <pattern
          id="points"
          width="38"
          height="38"
          patternUnits="userSpaceOnUse"
        >
          <circle cx="2" cy="2" r="2" fill={muted} opacity=".29" />
        </pattern>
        <linearGradient id="sheet" x2="1" y2="1">
          <stop stopColor="white" />
          <stop offset="1" stopColor="#bbd4ff" />
        </linearGradient>
      </defs>
      <circle cx="528" cy="540" r="492" fill="url(#points)" />
      {[0, 1, 2, 3].map((i) => {
        const t = ease(f, i * 4, i * 4 + 35);
        const y =
          552 -
          i * (40 + 58 * t) +
          100 * (1 - t) +
          Math.sin(f * 0.047 + i) * 12;
        return (
          <g
            key={i}
            transform={`translate(510 ${y}) scale(1 .62) rotate(-34)`}
            opacity={t}
          >
            <rect
              x="-347"
              y="-241"
              width="694"
              height="520"
              rx="27"
              fill={i === 3 ? "#7289b3" : "#112e70"}
            />
            <rect
              x="-347"
              y="-255"
              width="694"
              height="520"
              rx="27"
              fill={i === 3 ? "url(#sheet)" : i === 2 ? blue : "#173796"}
              stroke={i === 3 ? cream : "#639afe"}
              strokeWidth="3"
            />
            {i === 3 && (
              <>
                <rect x="-286" y="-190" width="265" height="39" fill={navy} />
                {[0, 1, 2, 3, 4, 5, 6].map((n) => (
                  <rect
                    key={n}
                    x="-286"
                    y={-100 + n * 43}
                    width={n === 6 ? 164 : 292}
                    height="13"
                    fill="#758caf"
                  />
                ))}
                <rect x="52" y="-190" width="226" height="378" fill={blue} />
                {[0, 1, 2, 3].map((k) => (
                  <rect
                    key={k}
                    x={80 + 45 * k}
                    y={145 - (k + 1) * 65 * ease(f, 19, 65)}
                    width="29"
                    height={(k + 1) * 65 * ease(f, 19, 65)}
                    fill={k === 3 ? mint : cream}
                  />
                ))}
                <rect
                  x={-325 + (640 * ((f + 10) % 120)) / 120}
                  y="-249"
                  width="9"
                  height="510"
                  fill="#52d562"
                />
              </>
            )}
          </g>
        );
      })}
    </svg>
  );
}
function Cover({ end = false }: { end?: boolean }) {
  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(ellipse at 80% 55%, #133c83, #07162e 57%)",
      }}
    >
      <Pages />
      <div style={pos(112, 230)}>
        <Kicker color={mint}>Team Hayag / APCTT Hackathon</Kicker>
        <Head style={{ fontSize: end ? 135 : 111, marginTop: 49 }}>
          {end ? (
            <>
              TRL
              <br />
              Assessment
            </>
          ) : (
            <>
              How ready is
              <br />
              your <span style={{ color: mint }}>prototype?</span>
            </>
          )}
        </Head>
        <Note style={{ marginTop: 48, fontSize: 48, color: cream }}>
          {end ? (
            <>
              Trace each finding back
              <br />
              to the report.
            </>
          ) : (
            <>What does the evidence show?</>
          )}
        </Note>
      </div>
    </AbsoluteFill>
  );
}
function Report() {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: blue }}>
      <div style={pos(108, 239)}>
        <Kicker color={mint}>Technology Readiness Level</Kicker>
        <Head style={{ marginTop: 40 }}>
          Start with a<br />
          PDF report.
        </Head>
        <Note style={{ marginTop: 50, fontSize: 48 }}>
          Check the evidence against
          <br />
          12 readiness criteria.
        </Note>
      </div>
      <Lift
        style={{
          ...pos(983, 100),
          width: 776,
          height: 881,
          background: cream,
          color: navy,
          padding: 65,
          boxShadow: "20px 20px #092887",
          rotate: 5 - 6 * ease(f, 0, 105) + "deg",
        }}
      >
        <div style={{ ...mono, fontSize: 29 }}>SAMPLE REPORT / PAGE 08</div>
        <div style={{ height: 4, background: navy, margin: "27px 0 32px" }} />
        <div style={{ fontFamily: serif, fontSize: 65 }}>Sensor validation</div>
        <svg
          width="640"
          height="254"
          style={{ marginTop: 38, background: "#e2e8e8" }}
        >
          {[1, 2, 3, 4].map((i) => (
            <path
              key={i}
              d={"M0 " + 50 * i + "h640"}
              stroke="#becacd"
              strokeWidth="2"
            />
          ))}
          <path
            d="M0 185L70 156 124 162 185 88 256 100 360 70 440 105 525 55 593 79 650 37"
            stroke={blue}
            strokeWidth="10"
            fill="none"
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset={1 - ease(f, 12, 65)}
          />
        </svg>
        <div
          style={{
            fontSize: 43,
            fontWeight: 400,
            letterSpacing: -1,
            lineHeight: 1.45,
            marginTop: 38,
          }}
        >
          <span
            style={{
              background:
                "linear-gradient(" + mint + "," + mint + ") no-repeat",
              backgroundSize: ease(f, 55, 116) * 100 + "% 100%",
              boxDecorationBreak: "clone",
            }}
          >
            In the lab, the sensor detected 98 of 100 test pulses.
          </span>
          <div style={{ color: "#566078", marginTop: 24 }}>
            Field trials are planned.
          </div>
        </div>
      </Lift>
      <Sound at={60} name="click" />
    </AbsoluteFill>
  );
}
function Citation() {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{ background: cream, color: navy, padding: "126px 128px" }}
    >
      <Kicker color={blue}>Criterion 04 / Laboratory validation</Kicker>
      <Head style={{ marginTop: 33 }}>Find the exact passage.</Head>
      <Lift
        delay={10}
        style={{
          fontFamily: serif,
          fontSize: 85,
          fontWeight: 400,
          lineHeight: 1.32,
          marginTop: 93,
        }}
      >
        “In the lab, the sensor detected
        <br />
        <span
          style={{
            background:
              "linear-gradient(" + mint + "," + mint + ") no-repeat left 90%",
            backgroundSize: ease(f, 27, 75) * 100 + "% 54%",
          }}
        >
          98 of 100 test pulses.
        </span>
        ”
      </Lift>
      <Lift
        delay={44}
        style={{
          marginTop: 74,
          borderTop: "3px solid #afbac6",
          paddingTop: 40,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <div style={mono}>SAMPLE REPORT / PAGE 08</div>
        <div style={{ fontSize: 49, color: blue, letterSpacing: -1 }}>
          ✓ Lab result documented
        </div>
      </Lift>
      <Sound at={56} name="ding" />
    </AbsoluteFill>
  );
}
function Plans() {
  return (
    <AbsoluteFill style={{ padding: "135px 126px" }}>
      <Kicker color={mint}>Same report / Page 08</Kicker>
      <Head style={{ marginTop: 44 }}>Was it tested in the field?</Head>
      <Lift
        delay={9}
        style={{
          fontFamily: serif,
          fontSize: 98,
          fontWeight: 400,
          marginTop: 101,
        }}
      >
        “Field trials are{" "}
        <span style={{ color: "#ffd380", fontStyle: "italic" }}>planned.</span>”
      </Lift>
      <Lift
        delay={38}
        style={{
          marginTop: 90,
          borderLeft: "10px solid #ffd380",
          paddingLeft: 38,
        }}
      >
        <div style={{ fontSize: 66, color: "#ffd380" }}>
          Insufficient evidence
        </div>
        <div
          style={{
            fontWeight: 400,
            letterSpacing: -1,
            fontSize: 46,
            marginTop: 19,
          }}
        >
          A plan doesn’t establish a completed trial.
        </div>
      </Lift>
      <Sound at={39} name="pop" />
    </AbsoluteFill>
  );
}
function Verdict() {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{ background: mint, color: navy, padding: "122px 114px" }}
    >
      <Kicker color={navy}>Team Hayag / Offline assessment</Kicker>
      <Head style={{ marginTop: 48, fontSize: 112 }}>
        A readiness estimate
        <br />
        when the evidence fits.
      </Head>
      <div style={{ display: "flex", gap: 14, marginTop: 80 }}>
        {Array.from({ length: 9 }, (_, i) => (
          <div
            key={i}
            style={{
              width: 172,
              background: navy,
              height: 160,
              color: cream,
              display: "grid",
              placeItems: "center",
              fontSize: 78,
              opacity: ease(f, 12 + i * 4, 31 + i * 4),
              translate:
                "0 " + (1 - ease(f, 12 + i * 4, 31 + i * 4)) * 56 + "px",
            }}
          >
            {i + 1}
          </div>
        ))}
      </div>
      <Note delay={53} style={{ marginTop: 53, fontSize: 50 }}>
        If the evidence falls short, the tool can withhold a rating.
      </Note>
      <Sound at={48} name="click" />
    </AbsoluteFill>
  );
}
function Assessment() {
  return (
    <Spot
      score="TRL"
      color="#608eff"
      bg={navy}
      ink={cream}
      scenes={[
        ["Readiness", <Cover />],
        ["The report", <Report />],
        ["Page citation", <Citation />],
        ["Plans and results", <Plans />],
        ["The TRL scale", <Verdict />],
        ["Team Hayag", <Cover end />],
      ]}
    />
  );
}
export const TRLComposition = () => (
  <Composition
    id="TRLAssessment"
    component={Assessment}
    width={1920}
    height={1080}
    fps={30}
    durationInFrames={900}
  />
);
