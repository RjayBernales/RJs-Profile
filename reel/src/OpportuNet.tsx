import { AbsoluteFill, Composition, useCurrentFrame } from "remotion";
import { Kicker, Head, Note, Lift, pos, ease } from "./Film";
import { Spot, Route, Sound, Photo } from "./Spot";

const blue = "#1445c9",
  lime = "#deff6d",
  night = "#07193d",
  snow = "#f5f8ff";
function Town({ end = false }: { end?: boolean }) {
  return (
    <AbsoluteFill style={{ color: "white" }}>
      <Photo name="s2.jpg" zoom={0.15} />
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(90deg,#061839fa 0%,#0c2357dc 38%,#0b22601f 100%)",
          padding: "225px 117px",
        }}
      >
        <Kicker color={lime}>
          {end ? "Part-time job search" : "OpportuNet   /   Manolo Fortich"}
        </Kicker>
        <Head
          style={{ fontSize: end ? 149 : 123, lineHeight: 1.05, marginTop: 55 }}
        >
          {end ? (
            "OpportuNet"
          ) : (
            <>
              Looking for
              <br />
              part-time work
              <br />
              <span style={{ color: lime }}>close to home?</span>
            </>
          )}
        </Head>
        {end && (
          <Note style={{ marginTop: 43, fontSize: 53 }}>
            Explore roles in Manolo Fortich.
          </Note>
        )}
      </AbsoluteFill>
      <svg width="352" height="430" style={pos(1295, 278)}>
        <Route
          path="M176 389C141 345 30 237 30 165A146 146 0 1 1 322 165C322 237 211 345 176 389Z"
          color={lime}
          width={20}
          delay={5}
          duration={57}
        />
        <Route
          path="M176 104a60 60 0 1 1 -.1 0"
          color={lime}
          width={19}
          delay={31}
          duration={43}
        />
      </svg>
    </AbsoluteFill>
  );
}
function Search() {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ padding: "142px 115px" }}>
      <Photo name="img3.jpg" style={{ left: 1065, width: 855 }} />
      <Kicker color={blue}>Search by job title</Kicker>
      <Head style={{ fontSize: 97, marginTop: 51 }}>
        Start with a role
        <br />
        you know.
      </Head>
      <Lift
        delay={12}
        style={{
          marginTop: 82,
          width: 715,
          padding: "37px 46px",
          borderRadius: 105,
          border: "5px solid " + blue,
          background: "white",
          fontSize: 56,
          letterSpacing: -2,
          display: "flex",
          gap: 37,
          alignItems: "center",
        }}
      >
        <svg width="62" height="62" strokeWidth="6" fill="none" stroke={blue}>
          <circle cx="24" cy="24" r="20" />
          <path d="M37 37L56 56" />
        </svg>
        <span>
          {"Clerk".slice(0, Math.max(0, Math.floor((f - 19) / 7)))}
          <span style={{ color: blue, opacity: f < 74 ? 1 : 0 }}>|</span>
        </span>
      </Lift>
      <Note delay={60} style={{ marginTop: 43 }}>
        Find listings that mention “Clerk”.
      </Note>
      <Sound at={53} name="click" />
    </AbsoluteFill>
  );
}
function Compare() {
  return (
    <AbsoluteFill
      style={{ background: blue, color: snow, padding: "124px 120px" }}
    >
      <Kicker color={lime}>Example listings / Manolo Fortich</Kicker>
      <Head style={{ marginTop: 44, fontSize: 92 }}>
        Compare pay and duration.
      </Head>
      {["Clerk", "Store Clerk"].map((title, i) => (
        <Lift
          key={title}
          delay={12 + i * 31}
          style={{
            ...pos(120 + i * 858, 407),
            background: i ? snow : lime,
            color: night,
            padding: "55px 60px",
            width: 797,
            boxSizing: "border-box",
            borderRadius: 38,
          }}
        >
          <div style={{ fontSize: 65 }}>{title}</div>
          <div
            style={{
              borderTop: "2px solid #05163342",
              marginTop: 43,
              paddingTop: 41,
              fontSize: 90,
              letterSpacing: -4,
            }}
          >
            {i ? "₱520" : "₱682"}{" "}
            <span style={{ fontSize: 43, letterSpacing: -1 }}>per day</span>
          </div>
          <div
            style={{
              marginTop: 39,
              fontSize: 47,
              fontWeight: 400,
              letterSpacing: -1,
            }}
          >
            {i ? "6 months" : "3 months"}
          </div>
        </Lift>
      ))}
      <Note delay={61} style={{ ...pos(122, 941), fontSize: 36 }}>
        Sample jobs from the project catalog.
      </Note>
    </AbsoluteFill>
  );
}
function Detail() {
  return (
    <AbsoluteFill>
      <Photo name="img2.jpg" style={{ width: 817 }} />
      <div style={pos(918, 150)}>
        <Kicker color={blue}>Clerk / Sample role</Kicker>
        <Head style={{ fontSize: 90, marginTop: 41 }}>
          What would
          <br />
          you do?
        </Head>
        {["Organize records", "Update data", "Answer customer questions"].map(
          (s, i) => (
            <Lift
              key={s}
              delay={16 + i * 21}
              style={{
                marginTop: 49,
                display: "flex",
                alignItems: "center",
                gap: 27,
                fontSize: 48,
                letterSpacing: -1,
              }}
            >
              <svg width="66" height="66">
                <circle cx="33" cy="33" r="32" fill={blue} />
                <Route
                  path="M17 33L29 45L49 21"
                  color={lime}
                  width={6}
                  delay={17 + i * 21}
                  duration={18}
                />
              </svg>
              {s}
            </Lift>
          ),
        )}
      </div>
    </AbsoluteFill>
  );
}
function Check() {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{ background: night, color: snow, padding: "130px 120px" }}
    >
      <Kicker color={lime}>Before applying</Kicker>
      <Head style={{ fontSize: 98, marginTop: 43 }}>
        Check the requirements.
      </Head>
      {["Qualifications", "Work location", "Application deadline"].map(
        (s, i) => (
          <Lift
            key={s}
            delay={11 + 21 * i}
            style={{
              ...pos(122, 392 + i * 175),
              width: 1660,
              paddingTop: 37,
              borderTop: "2px solid #ffffff48",
              display: "flex",
              alignItems: "center",
              fontSize: 65,
              letterSpacing: -2,
            }}
          >
            <span
              style={{
                marginRight: 70,
                color: lime,
                fontSize: 47,
                fontFamily: "monospace",
              }}
            >
              0{i + 1}
            </span>
            {s}
            <span
              style={{
                marginLeft: "auto",
                color: lime,
                opacity: ease(f, 36 + i * 21, 54 + i * 21),
              }}
            >
              ✓
            </span>
          </Lift>
        ),
      )}
      <Sound at={87} name="ding" />
    </AbsoluteFill>
  );
}
function JobsFilm() {
  return (
    <Spot
      score="Jobs"
      color={lime}
      bg={snow}
      ink={night}
      scenes={[
        ["Local opportunities", <Town />],
        ["Search for Clerk", <Search />],
        ["Compare roles", <Compare />],
        ["Review the work", <Detail />],
        ["Application checklist", <Check />],
        ["OpportuNet", <Town end />],
      ]}
    />
  );
}
export const JobsComposition = () => (
  <Composition
    id="OpportuNet"
    component={JobsFilm}
    durationInFrames={900}
    fps={30}
    width={1920}
    height={1080}
  />
);
