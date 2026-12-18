import {
  AbsoluteFill,
  Audio,
  Composition,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { Film, Head, Kicker, Lift, Note, Picture, ease, pos } from "./Film";
const ink = "#161335",
  violet = "#5838d9",
  acid = "#dfff76";
const products = [
  "DOQAUS headphones",
  "Galaxy A36 5G",
  "Ryzen 5 desktop",
  "Lenovo Tab Pro",
];
const price = ["₱1,606.46", "₱17,920.99", "₱54,334.99", "₱19,156.18"];
function Device({ id, size }: { id: number; size: number }) {
  return (
    <div
      style={{
        width: size,
        height: size,
        overflow: "hidden",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "white",
        borderRadius: "50%",
      }}
    >
      <Picture
        file={"f" + (id + 1) + ".png"}
        style={{ width: "117%", flexShrink: 0 }}
      />
    </div>
  );
}
function Drop({ outro = false }: { outro?: boolean }) {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(110deg,#3921a4,#7b4dff)",
        padding: "181px 117px",
      }}
    >
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          style={{
            ...pos(1070 - i * 89, 160 - i * 89),
            width: 760 + i * 178,
            height: 760 + i * 178,
            border: "4px solid #ffffff44",
            borderRadius: "50%",
            scale: String(
              0.7 +
                0.32 * ease(f, i * 6, 49 + i * 6) +
                0.045 * Math.sin(f * 0.06 + i),
            ),
          }}
        />
      ))}
      <div
        style={{
          ...pos(1070, 160),
          transform:
            "rotate(" +
            (-14 + 22 * ease(f, 0, 110)) +
            "deg) scale(" +
            (0.61 + 0.39 * ease(f, 0, 32)) +
            ")",
        }}
      >
        <Device id={outro ? 1 : 0} size={760} />
      </div>
      <div style={{ marginTop: 45 }}>
        <Kicker color={acid}>
          {outro ? "Online storefront" : "Tech Bazaar PH"}
        </Kicker>
        <Head style={{ fontSize: 151, marginTop: 48 }}>
          {outro ? (
            <>
              Tech
              <br />
              Bazaar PH
            </>
          ) : (
            <>
              Sound
              <br />
              <span style={{ color: acid }}>upgrade?</span>
            </>
          )}
        </Head>
        <Note style={{ marginTop: 32 }}>
          {outro
            ? "Find your next device."
            : "Start with a pair of headphones."}
        </Note>
      </div>
    </AbsoluteFill>
  );
}
function Shelf() {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{ background: "#eeeaff", color: ink, padding: "95px 110px" }}
    >
      <Kicker color={violet}>Featured products / Demo prices</Kicker>
      <Head style={{ marginTop: 30, fontSize: 99 }}>
        What else is on your list?
      </Head>
      {products.map((name, i) => (
        <Lift
          key={name}
          delay={i * 9 + 10}
          style={{
            ...pos(102 + i * 432, 375),
            width: 412,
            textAlign: "center",
          }}
        >
          <div
            style={{
              translate: "0 " + 12 * Math.sin(f * 0.055 + i) + "px",
              margin: "auto",
              width: 376,
            }}
          >
            <Device id={i} size={376} />
          </div>
          <div style={{ fontSize: 36, marginTop: 48, letterSpacing: -1 }}>
            {name}
          </div>
          <div
            style={{
              fontSize: 45,
              marginTop: 16,
              color: violet,
              letterSpacing: -1,
            }}
          >
            {price[i]}
          </div>
        </Lift>
      ))}
    </AbsoluteFill>
  );
}
function Cart() {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{ background: "white", color: ink, padding: "105px 120px" }}
    >
      <Head style={{ fontSize: 94 }}>
        Pair the phone with <span style={{ color: violet }}>headphones.</span>
      </Head>
      <Lift
        delay={8}
        style={{
          ...pos(101, 285),
          width: 932,
          height: 512,
          overflow: "hidden",
        }}
      >
        <Picture
          file="techbazaar-desktop.png"
          style={{ ...pos(-1332, -646), width: 2670 }}
        />
      </Lift>
      {["Galaxy A36 5G", "DOQAUS"].map((item, i) => {
        const at = 51 + i * 54;
        return (
          <div
            key={item}
            style={{
              ...pos(139 + i * 460, 674),
              width: 405,
              height: 86,
              border: "7px solid " + violet,
              borderRadius: 25,
              opacity: ease(f, at - 12, at) - ease(f, at + 14, at + 26),
              scale: String(1.15 - 0.15 * ease(f, at - 12, at)),
            }}
          />
        );
      })}
      <div style={{ ...pos(1230, 369), width: 580, fontSize: 47 }}>
        <Kicker color={violet}>Your cart</Kicker>
        <Lift delay={51} style={{ marginTop: 42 }}>
          + Galaxy A36 5G
        </Lift>
        <Lift delay={105} style={{ marginTop: 38 }}>
          + Headphones
        </Lift>
      </div>
      <div
        style={{
          ...pos(119, 815),
          width: 1682,
          borderTop: "3px solid " + ink,
          paddingTop: 36,
          fontSize: 73,
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <span>{f < 51 ? "Empty cart" : f < 105 ? "1 item" : "2 items"}</span>
        <span style={{ color: violet }}>
          {f < 51 ? "₱0.00" : f < 105 ? price[1] : "₱19,527.45"}
        </span>
      </div>
      <Sequence from={51}>
        <Audio src={staticFile("audio/sfx-pop.wav")} volume={0.21} />
      </Sequence>
      <Sequence from={105}>
        <Audio src={staticFile("audio/sfx-pop.wav")} volume={0.21} />
      </Sequence>
    </AbsoluteFill>
  );
}
function Checkout() {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: ink, padding: "245px 125px" }}>
      <Kicker color={acid}>Demo checkout</Kicker>
      <Head style={{ marginTop: 49, fontSize: 115 }}>
        Check the total.
        <br />
        Place the order.
      </Head>
      <Note style={{ marginTop: 48 }}>Review both items before you pay.</Note>
      <Lift
        style={{
          ...pos(1100, 129),
          width: 670,
          height: 821,
          background: "#fff",
          borderRadius: 34,
          padding: "68px 55px",
          boxSizing: "border-box",
          color: ink,
          fontSize: 41,
          letterSpacing: -1,
          rotate: -4 + 4 * ease(f, 0, 86) + "deg",
        }}
      >
        <Kicker color={violet}>Order summary</Kicker>
        {["Galaxy A36", "Headphones", "Total"].map((s, i) => (
          <Lift
            key={s}
            delay={10 + i * 11}
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginTop: 58,
              paddingTop: 29,
              borderTop: "2px dashed #bbb",
            }}
          >
            <span>{s}</span>
            <span>{[price[1], price[0], "₱19,527.45"][i]}</span>
          </Lift>
        ))}
        <div
          style={{
            background: f > 100 ? acid : violet,
            color: f > 100 ? ink : "white",
            borderRadius: 60,
            padding: 30,
            textAlign: "center",
            marginTop: 65,
            scale: String(1 - 0.07 * Math.exp(-(((f - 100) / 5) ** 2))),
          }}
        >
          {f > 100 ? "Order placed ✓" : "Place order"}
        </div>
      </Lift>
    </AbsoluteFill>
  );
}
function Parcel() {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: acid, color: ink }}>
      <div
        style={{
          ...pos(155, 180),
          transform:
            "translateY(" +
            (110 - 110 * ease(f, 0, 36) + 12 * Math.sin(f / 16)) +
            "px)",
        }}
      >
        <svg width="715" height="740" viewBox="0 0 710 740">
          <ellipse cx="355" cy="671" rx="295" ry="39" fill="#15133221" />
          <path d="M42 190L355 32 668 190 355 345Z" fill="#ab91ff" />
          <path d="M42 190V505L355 674V345Z" fill={violet} />
          <path d="M355 345V674L668 505V190Z" fill="#342385" />
          <path d="M155 132L230 95 548 249V413L471 451V288Z" fill="#fff" />
          <path
            d="M115 348L175 439 292 346"
            stroke={acid}
            strokeWidth="30"
            fill="none"
            strokeLinecap="round"
            strokeDasharray="300"
            strokeDashoffset={300 * (1 - ease(f, 32, 78))}
          />
        </svg>
      </div>
      <div style={pos(955, 337)}>
        <Kicker color={violet}>Tech Bazaar PH</Kicker>
        <Head style={{ marginTop: 37, fontSize: 113 }}>Order placed.</Head>
        <Note style={{ marginTop: 35 }}>
          Sign in to review your orders
          <br />
          and check their status.
        </Note>
      </div>
      <Sequence from={32}>
        <Audio src={staticFile("audio/sfx-ding.wav")} volume={0.2} />
      </Sequence>
    </AbsoluteFill>
  );
}
export function TechBazaarFilm() {
  return (
    <Film score="T" color="#9e85ff" background={ink}>
      <Sequence name="Sound upgrade" durationInFrames={120}>
        <Drop />
      </Sequence>
      <Sequence name="Shop the range" from={120} durationInFrames={180}>
        <Shelf />
      </Sequence>
      <Sequence name="Build a bundle" from={300} durationInFrames={180}>
        <Cart />
      </Sequence>
      <Sequence name="Review the receipt" from={480} durationInFrames={150}>
        <Checkout />
      </Sequence>
      <Sequence name="Order placed" from={630} durationInFrames={150}>
        <Parcel />
      </Sequence>
      <Sequence name="Find your device" from={780} durationInFrames={120}>
        <Drop outro />
      </Sequence>
    </Film>
  );
}
export const TechBazaarComposition = () => (
  <Composition
    id="TechBazaarPH"
    component={TechBazaarFilm}
    durationInFrames={900}
    fps={30}
    width={1920}
    height={1080}
  />
);
