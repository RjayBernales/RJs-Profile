import { AbsoluteFill, Composition, useCurrentFrame } from "remotion";
import { Kicker, Lift, Note, Picture, ease, pos } from "./Film";
import { Photo, Spot, Sound, serif, Route } from "./Spot";

const pine = "#123f29",
  lime = "#dcf27d",
  cream = "#fcf7e8",
  wheat = "#f2bd50";
function Harvest({ end = false }: { end?: boolean }) {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "white" }}>
      <Photo
        name="hero-farm.jpg"
        style={end ? { left: 877, width: 1043 } : undefined}
      />
      {end ? (
        <>
          <Lift style={pos(67, 30)}>
            <Picture file="series/sagipani logo.jpeg" style={{ width: 745 }} />
          </Lift>
          <Lift
            delay={12}
            style={{
              ...pos(60, 821),
              width: 760,
              textAlign: "center",
              fontSize: 56,
              letterSpacing: -2,
            }}
          >
            List your farm
            <br />
            by-products.
          </Lift>
        </>
      ) : (
        <>
          <AbsoluteFill
            style={{
              background:
                "linear-gradient(90deg,#062914ed 0%,#07291899 48%,#09220d08 95%)",
              color: cream,
              padding: "235px 118px",
            }}
          >
            <Kicker color={lime}>Sagip-Ani / Bukidnon</Kicker>
            <Lift
              style={{
                fontFamily: serif,
                fontSize: 144,
                lineHeight: 1.04,
                marginTop: 47,
                fontWeight: 400,
                letterSpacing: -6,
              }}
            >
              After harvest,
              <br />
              <i style={{ color: lime }}>what’s left?</i>
            </Lift>
            <svg
              width="800"
              height="100"
              style={{ marginTop: 18, opacity: ease(f, 15, 36) }}
            >
              <Route path="M8 48 Q275 2 612 35" color={wheat} duration={38} />
            </svg>
          </AbsoluteFill>
        </>
      )}
    </AbsoluteFill>
  );
}
function Materials() {
  return (
    <AbsoluteFill style={{ padding: "111px 105px" }}>
      <Kicker color={pine}>Waste-to-Worth Exchange</Kicker>
      <Lift
        style={{
          fontFamily: serif,
          fontSize: 103,
          fontWeight: 400,
          marginTop: 22,
        }}
      >
        Give farm leftovers a second use.
      </Lift>
      {["Corn husks", "Pineapple crowns", "Rejected produce"].map((s, i) => (
        <Lift
          key={s}
          delay={11 + i * 14}
          style={{ ...pos(106 + i * 577, 347), width: 545 }}
        >
          <Photo
            name={
              ["corn-husks", "pineapple-crowns", "rejected-produce"][i] + ".jpg"
            }
            style={{
              position: "relative",
              width: 545,
              height: 493,
              borderRadius: "220px 220px 16px 16px",
            }}
          />
          <div
            style={{
              textAlign: "center",
              fontSize: 46,
              letterSpacing: -1,
              marginTop: 34,
            }}
          >
            {s}
          </div>
        </Lift>
      ))}
    </AbsoluteFill>
  );
}
function Listing() {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: pine, color: cream }}>
      <Photo name="corn-husks.jpg" style={{ left: 1000, width: 920 }} />
      <div style={pos(111, 157)}>
        <Kicker color={lime}>Supplier / Example listing</Kicker>
        <Lift
          style={{
            fontFamily: serif,
            fontSize: 111,
            fontWeight: 400,
            marginTop: 42,
            lineHeight: 1.04,
          }}
        >
          What do you
          <br />
          have to offer?
        </Lift>
        <Lift
          delay={23}
          style={{ marginTop: 82, fontSize: 62, letterSpacing: -2 }}
        >
          Corn husks
        </Lift>
        <div
          style={{
            fontSize: 114,
            color: lime,
            marginTop: 16,
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {Math.round(120 * ease(f, 25, 83))} kg
        </div>
        <Note delay={72}>Add the quantity and pickup location.</Note>
      </div>
      <Sound at={80} />
    </AbsoluteFill>
  );
}
function Match() {
  return (
    <AbsoluteFill style={{ padding: "104px 114px" }}>
      <Kicker color={pine}>Buyer / Example request</Kicker>
      <Lift
        style={{
          fontFamily: serif,
          fontSize: 110,
          fontWeight: 400,
          marginTop: 36,
        }}
      >
        Who needs corn husks?
      </Lift>
      <svg width="1920" height="1080" style={pos(0, 0)}>
        <path d="M0 546Q560 252 934 566T1920 422V1080H0Z" fill="#d8e9c0" />
        <path d="M0 793Q370 474 941 744T1920 627V1080H0Z" fill="#abc87e" />
        <Route
          path="M427 672 C706 837 730 429 994 562 S1309 701 1473 492"
          color={pine}
          delay={19}
          duration={74}
          width={13}
        />
      </svg>
      {["Supplier", "Buyer"].map((name, i) => (
        <Lift
          key={name}
          delay={i ? 60 : 8}
          style={{
            ...pos(i ? 1240 : 194, i ? 323 : 503),
            width: 466,
            color: cream,
            textAlign: "center",
            fontSize: 48,
            letterSpacing: -1,
          }}
        >
          <div
            style={{ padding: "26px 5px", borderRadius: 22, background: pine }}
          >
            {name} · {i ? 100 : 120} kg
          </div>
          <div
            style={{
              margin: "38px auto",
              width: 48,
              height: 48,
              background: wheat,
              borderRadius: "100%",
              border: "9px solid " + pine,
            }}
          />
        </Lift>
      ))}
      <Note delay={67} style={{ ...pos(110, 915), fontWeight: 700 }}>
        Compare the material, quantity and distance.
      </Note>
    </AbsoluteFill>
  );
}
function Collect() {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Photo
        name="how-it-works.jpg"
        focus="10% center"
        style={{ width: 825 }}
      />
      <div style={pos(950, 182)}>
        <Kicker color={pine}>Collection / Example</Kicker>
        <Lift
          style={{
            fontFamily: serif,
            fontSize: 111,
            lineHeight: 1.04,
            marginTop: 46,
            fontWeight: 400,
          }}
        >
          Agree on
          <br />a pickup.
        </Lift>
        <Lift
          delay={27}
          style={{
            fontSize: 51,
            letterSpacing: -1,
            padding: "34px 47px",
            borderRadius: 100,
            background: f >= 78 ? pine : wheat,
            color: f >= 78 ? cream : pine,
            marginTop: 62,
            width: 665,
            whiteSpace: "nowrap",
            textAlign: "center",
          }}
        >
          {f >= 78 ? "Request accepted ✓" : "Request sent"}
        </Lift>
        <Note delay={71} style={{ marginTop: 48 }}>
          Confirm the details together.
        </Note>
      </div>
      <Sound at={78} name="ding" />
    </AbsoluteFill>
  );
}
function Sagip() {
  return (
    <Spot
      score="SagipAni"
      bg={cream}
      ink={pine}
      color={wheat}
      scenes={[
        ["Bukidnon harvest", <Harvest />],
        ["Materials", <Materials />],
        ["Supplier listing", <Listing />],
        ["Buyer demand", <Match />],
        ["Collection", <Collect />],
        ["Sagip-Ani", <Harvest end />],
      ]}
    />
  );
}
export const SagipComposition = () => (
  <Composition
    id="SagipAni"
    component={Sagip}
    durationInFrames={900}
    fps={30}
    width={1920}
    height={1080}
  />
);
