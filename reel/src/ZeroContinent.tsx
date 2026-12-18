import {
  AbsoluteFill,
  Audio,
  Composition,
  OffthreadVideo,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { ease, Lift, pos } from "./Film";

const parchment = "#fff5dd",
  gold = "#ffda85";
const serif = "Georgia, 'Liberation Serif', serif";
function Embers() {
  const f = useCurrentFrame();
  return (
    <svg width="1920" height="1080" style={pos(0, 0)}>
      {Array.from({ length: 62 }, (_, i) => (
        <circle
          key={i}
          cx={(i * 277 + 13 * Math.sin(i + f * 0.026)) % 1920}
          cy={1100 - ((i * 127 + f * ((i % 4) + 1) * 0.43) % 1140)}
          r={(i % 3) + 1.1}
          fill={gold}
          opacity={0.33 + 0.32 * Math.sin(i + f * 0.061)}
        />
      ))}
    </svg>
  );
}
function Scene({ id, children }: { id: number; children: React.ReactNode }) {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <OffthreadVideo
        muted
        src={staticFile("zero/realm-" + id + ".mp4")}
        style={{ width: "100%", height: "100%" }}
      />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(0deg,#050c16 0%,rgba(4,10,22,.86) 20%,rgba(5,9,20,.05) 65%,rgba(4,8,12,.22))",
        }}
      />
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(ellipse at 48% 42%,transparent 42%,#04081377)",
        }}
      />
      <Embers />
      {children}
      {id !== 0 && (
        <AbsoluteFill
          style={{
            background: "#ffecb0",
            opacity: (1 - ease(f, 0, 12)) * (id === 3 ? 0.85 : 0.26),
          }}
        />
      )}
    </AbsoluteFill>
  );
}
function Seal({ end = false }: { end?: boolean }) {
  const f = useCurrentFrame();
  return (
    <Scene id={end ? 7 : 0}>
      <AbsoluteFill
        style={{
          background: "linear-gradient(0deg,#05081490,transparent 94%)",
          textAlign: "center",
          alignItems: "center",
          justifyContent: "flex-end",
          paddingBottom: 121,
        }}
      >
        <Lift
          style={{
            fontSize: 30,
            letterSpacing: 8,
            color: gold,
            fontWeight: 600,
          }}
        >
          {end ? "HEAVEN   ✦   EARTH" : "MULTI-AGENT SIMULATION"}
        </Lift>
        <Lift
          delay={3}
          style={{
            fontFamily: serif,
            fontSize: 153,
            lineHeight: 1.24,
            letterSpacing: 4 + 9 * ease(f, 0, 107),
            textShadow: "0 5px 26px #000a",
          }}
        >
          ZERO CONTINENT
        </Lift>
        <div
          style={{
            width: 890 * ease(f, 0, 50),
            height: 2,
            background:
              "linear-gradient(90deg,transparent,#ffce76,transparent)",
          }}
        />
        <Lift
          delay={14}
          style={{
            marginTop: 35,
            fontSize: 41,
            letterSpacing: 4,
            color: parchment,
          }}
        >
          {end ? "One world. Many minds." : "DESIGN PREVIEW"}
        </Lift>
      </AbsoluteFill>
    </Scene>
  );
}
function Caption({
  tag,
  title,
  body,
}: {
  tag: string;
  title: string;
  body: string;
}) {
  const f = useCurrentFrame();
  return (
    <div style={pos(116, 645)}>
      <div
        style={{
          display: "flex",
          gap: 23,
          alignItems: "center",
          height: 40,
          color: gold,
          fontSize: 29,
          letterSpacing: 5,
          fontWeight: 600,
        }}
      >
        <div
          style={{ width: ease(f, 0, 28) * 88, height: 3, background: gold }}
        />
        {tag.toUpperCase()}
      </div>
      <Lift
        delay={2}
        style={{
          fontFamily: serif,
          fontSize: 103,
          letterSpacing: -2,
          marginTop: 14,
          lineHeight: 1.17,
        }}
      >
        {title}
      </Lift>
      <Lift
        delay={11}
        style={{
          fontSize: 45,
          color: "#fff7e9",
          marginTop: 21,
          letterSpacing: -0.6,
        }}
      >
        {body}
      </Lift>
    </div>
  );
}
// The same drawing passes through the three communities, gaining a layer at each stop.
function Drawing({ step }: { step: number }) {
  const f = useCurrentFrame();
  const reveal = (i: number) =>
    step > i ? 1 : step === i ? ease(f, 9, 73) : 0;
  return (
    <svg
      width="520"
      height="305"
      viewBox="0 0 520 305"
      style={pos(1296, 656)}
      fill="none"
      stroke={gold}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <g strokeWidth="3.5" strokeDasharray="1" strokeDashoffset={1 - reveal(1)}>
        <path
          pathLength="1"
          d="M20 149h71l23 26 26 39 22 5M500 149h-65l-36 24-15 43-23 8"
        />
        {[0, 1, 2].map((i) => (
          <path
            key={i}
            pathLength="1"
            stroke="#9ee6ef"
            d={
              "M138 " + (228 + i * 15) + "q20 -9 40 0t40 0t40 0t40 0t40 0t40 0"
            }
          />
        ))}
        <path
          strokeWidth="2"
          pathLength="1"
          d="M92 116V57m0 18h337m0-18v59M111 86 92 75l19-11M409 64l20 11-20 11"
        />
      </g>
      <g strokeWidth="5" strokeDasharray="1" strokeDashoffset={1 - reveal(2)}>
        <path
          pathLength="1"
          d="M69 146Q255 46 449 146L449 151H398C319 90 193 90 115 151H69Z"
        />
        <path
          pathLength="1"
          strokeWidth="3"
          d="M69 123Q255 23 449 123M68 123v19m65-47v22m62-42v21m64-31v24m64-14v22m62 0v23m64 2v22"
        />
      </g>
      {step === 3 && (
        <g strokeWidth="4" stroke="#98f1bc">
          <circle cx="262" cy="172" r="33" opacity={ease(f, 9, 28)} />
          <path
            d="M244 172l13 13 23-29"
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset={1 - ease(f, 25, 52)}
          />
        </g>
      )}
    </svg>
  );
}
function ContinentFilm() {
  return (
    <AbsoluteFill
      style={{
        background: "#060d18",
        fontFamily: "Arial, sans-serif",
        color: parchment,
      }}
    >
      <Audio src={staticFile("zero/continent.m4a")} />
      <Sequence name="Zero Continent" durationInFrames={120}>
        <Seal />
      </Sequence>
      <Sequence name="The Creator’s request" from={120} durationInFrames={120}>
        <Scene id={1}>
          <Caption
            tag="Heaven   /   The Palace"
            title="“Design a bridge.”"
            body="Ross plans the task. Sam records each decision."
          />
        </Scene>
      </Sequence>
      <Sequence name="A message for Earth" from={240} durationInFrames={90}>
        <Scene id={2}>
          <Caption
            tag="Heaven to Earth"
            title="The Golden Gate"
            body="A messenger carries the plan to Earth."
          />
        </Scene>
      </Sequence>
      <Sequence name="Elven research" from={330} durationInFrames={120}>
        <Scene id={3}>
          <Caption
            tag="Earth   /   Elves"
            title="Aelorindal"
            body="Researchers map the river crossing."
          />
          <Drawing step={1} />
        </Scene>
      </Sequence>
      <Sequence name="Dwarven design" from={450} durationInFrames={120}>
        <Scene id={4}>
          <Caption
            tag="Earth   /   Dwarves"
            title="Thorinvar"
            body="Craftspeople design the arch."
          />
          <Drawing step={2} />
        </Scene>
      </Sequence>
      <Sequence name="High Human engineering" from={570} durationInFrames={120}>
        <Scene id={5}>
          <Caption
            tag="Earth   /   High Humans"
            title="Aurelheim"
            body="Engineers test the design."
          />
          <Drawing step={3} />
        </Scene>
      </Sequence>
      <Sequence name="The completed record" from={690} durationInFrames={120}>
        <Scene id={6}>
          <Caption
            tag="Heaven   /   Knowledge Hall"
            title="The work returns to Heaven."
            body="After review, the plans enter the shared archive."
          />
        </Scene>
      </Sequence>
      <Sequence name="One world" from={810} durationInFrames={90}>
        <Seal end />
      </Sequence>
    </AbsoluteFill>
  );
}
export const ZeroContinentComposition = () => (
  <Composition
    id="ZeroContinent"
    component={ContinentFilm}
    durationInFrames={900}
    fps={30}
    width={1920}
    height={1080}
  />
);
