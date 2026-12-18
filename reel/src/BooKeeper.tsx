import { AbsoluteFill, Composition, useCurrentFrame } from "remotion";
import { Kicker, Lift, Note, Picture, ease, pos } from "./Film";
import { Spot, Sound, serif } from "./Spot";

const violet = "#5743bc",
  paper = "#fff5dd",
  ink = "#241c35",
  lemon = "#ffde6e";
const books = [
  "freefall",
  "clever_lands",
  "darknet",
  "economic",
  "radical_gardening",
  "the_happy_lemon",
];
function Book({ id, w, yaw = 0 }: { id: number; w: number; yaw?: number }) {
  const h = (w * 500) / 330,
    depth = w * 0.094;
  return (
    <div
      style={{ width: w, height: h, position: "relative", perspective: 1800 }}
    >
      <div
        style={{
          width: w,
          height: h,
          transformStyle: "preserve-3d",
          transform: "rotateY(" + yaw + "deg)",
          boxShadow: "12px 31px 43px #14091f3d",
        }}
      >
        <div
          style={{
            ...pos(0, 0),
            width: depth,
            height: h,
            transform: "rotateY(90deg)",
            transformOrigin: "left",
            background: "linear-gradient(90deg,#2a1831,#473b54 70%,#1b1222)",
          }}
        />
        <div
          style={{
            ...pos(w, 0),
            width: depth,
            height: h,
            transform: "rotateY(90deg)",
            transformOrigin: "left",
            background:
              "repeating-linear-gradient(90deg,#eee5ce,#f8f5e9 2px,#d6cfbc 3px)",
          }}
        />
        <Picture
          file={"series/" + books[id] + ".jpg"}
          style={{
            ...pos(0, 0),
            width: w,
            height: h,
            borderRadius: "3px 10px 10px 3px",
          }}
        />
        <div
          style={{
            ...pos(0, 0),
            width: w,
            height: h,
            background:
              "linear-gradient(90deg,#0004,transparent 2%,#0002 4%,#fff2 5%,transparent 8%)",
          }}
        />
      </div>
    </div>
  );
}
function Opening({ end = false }: { end?: boolean }) {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: violet, color: paper }}>
      <div
        style={{
          ...pos(956, 46),
          height: 1000,
          width: 1000,
          borderRadius: "50%",
          background: "#7762d5",
        }}
      />
      {[0, 5, 1].map((id, i) => (
        <Lift
          key={id}
          delay={i * 5}
          style={{
            ...pos([940, 1448, 1170][i], [238, 230, 172][i]),
            rotate: [-16, 15, -3][i] + "deg",
            transform: "translateY(" + 12 * Math.sin(f / 16 + i) + "px)",
          }}
        >
          <Book
            id={id}
            w={i === 2 ? 460 : 372}
            yaw={16 - 18 * ease(f, 0, 115)}
          />
        </Lift>
      ))}
      <div style={pos(116, 263)}>
        <Kicker color={lemon}>{end ? "Online bookstore" : "BooKeeper"}</Kicker>
        <Lift
          style={{
            fontFamily: serif,
            fontWeight: 400,
            fontSize: end ? 145 : 126,
            lineHeight: 1.04,
            marginTop: 46,
            letterSpacing: -6,
          }}
        >
          {end ? (
            "BooKeeper"
          ) : (
            <>
              What’s next
              <br />
              on your <i style={{ color: lemon }}>shelf?</i>
            </>
          )}
        </Lift>
        <Note style={{ marginTop: 53, fontSize: 49 }}>
          {end ? "Find your next read." : "Browse books from home."}
        </Note>
      </div>
    </AbsoluteFill>
  );
}
function Browse() {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ padding: "108px 118px" }}>
      <Kicker color={violet}>Browse the collection</Kicker>
      <Lift
        style={{
          fontSize: 110,
          fontFamily: serif,
          fontWeight: 400,
          marginTop: 28,
        }}
      >
        From thrillers to gardening.
      </Lift>
      <div
        style={{
          ...pos(116 - 480 * ease(f, 24, 168), 376),
          display: "flex",
          gap: 72,
        }}
      >
        {books.map((id, i) => (
          <Lift key={id} delay={i * 5}>
            <Book id={i} w={315} yaw={-12 + 15 * Math.sin(f * 0.02 + i)} />
          </Lift>
        ))}
      </div>
      <div
        style={{
          ...pos(0, 870),
          height: 24,
          width: 1920,
          background: "#d9b891",
          boxShadow: "0 23px 45px #441f232e",
        }}
      />
    </AbsoluteFill>
  );
}
function Search() {
  const f = useCurrentFrame(),
    value = "Clever Lands".slice(0, Math.max(0, Math.floor((f - 12) / 4)));
  return (
    <AbsoluteFill style={{ background: "#f2eafa", padding: "185px 122px" }}>
      <Kicker color={violet}>Book search</Kicker>
      <Lift
        style={{
          fontSize: 113,
          fontFamily: serif,
          fontWeight: 400,
          marginTop: 36,
          lineHeight: 1.03,
        }}
      >
        A title in mind?
      </Lift>
      <Lift
        delay={10}
        style={{
          marginTop: 90,
          width: 830,
          padding: "33px 45px",
          fontSize: 58,
          letterSpacing: -1,
          display: "flex",
          alignItems: "center",
          gap: 33,
          background: "white",
          borderRadius: 80,
          border: "4px solid " + violet,
        }}
      >
        <svg width="61" height="61" stroke={violet} strokeWidth="6" fill="none">
          <circle cx="25" cy="25" r="20" />
          <path d="M39 39L58 58" />
        </svg>
        {value}
        <span style={{ marginLeft: -30, color: violet }}>|</span>
      </Lift>
      <Note delay={63} style={{ marginTop: 56 }}>
        Clever Lands by Lucy Crehan
      </Note>
      <Lift
        delay={54}
        style={{
          ...pos(1191, 149),
          rotate: "6deg",
          scale: String(0.73 + 0.27 * ease(f, 52, 105)),
        }}
      >
        <Book id={1} w={501} yaw={40 - 53 * ease(f, 56, 148)} />
      </Lift>
      <Sound at={57} />
    </AbsoluteFill>
  );
}
function Cart() {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Lift style={{ ...pos(242, 162), rotate: "-7deg" }}>
        <Book id={1} w={480} yaw={22 - 30 * ease(f, 0, 132)} />
      </Lift>
      <div style={pos(931, 211)}>
        <Kicker color={violet}>Shopping cart / Example</Kicker>
        <Lift
          style={{
            fontSize: 104,
            fontFamily: serif,
            fontWeight: 400,
            marginTop: 34,
          }}
        >
          Choose a copy.
        </Lift>
        <Lift
          delay={13}
          style={{
            marginTop: 63,
            fontSize: 48,
            borderTop: "2px solid #241c3555",
            paddingTop: 43,
            width: 735,
            display: "flex",
            justifyContent: "space-between",
            letterSpacing: -1,
          }}
        >
          Clever Lands <span>Qty 1</span>
        </Lift>
        <Lift
          delay={26}
          style={{
            marginTop: 61,
            width: 550,
            textAlign: "center",
            borderRadius: 90,
            fontSize: 47,
            padding: "33px 0",
            letterSpacing: -1,
            color: "white",
            background: f < 72 ? violet : "#17694c",
            scale: String(1 - 0.08 * Math.exp(-(((f - 70) / 5) ** 2))),
          }}
        >
          {f < 72 ? "Add to cart" : "Added to cart ✓"}
        </Lift>
      </div>
      <Sound at={72} name="click" />
    </AbsoluteFill>
  );
}
function Checkout() {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: ink, color: paper }}>
      <div style={pos(119, 243)}>
        <Kicker color={lemon}>Checkout / Example order</Kicker>
        <Lift
          style={{
            fontSize: 110,
            fontFamily: serif,
            fontWeight: 400,
            marginTop: 35,
            lineHeight: 1.07,
          }}
        >
          Choose how
          <br />
          you’ll pay.
        </Lift>
        <Note delay={28} style={{ marginTop: 45 }}>
          Review your order and check
          <br />
          its status under Orders.
        </Note>
      </div>
      <Lift
        style={{
          ...pos(1001, 137),
          width: 744,
          height: 805,
          background: paper,
          color: ink,
          padding: "69px 57px",
          boxSizing: "border-box",
          rotate: 6 - 8 * ease(f, 0, 112) + "deg",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 43,
            fontSize: 56,
            fontFamily: serif,
            fontWeight: 400,
          }}
        >
          <Book id={1} w={150} />
          Clever Lands
        </div>
        {["Delivery address", "Cash on delivery", "Order placed"].map(
          (s, i) => (
            <Lift
              key={s}
              delay={i * 27 + 15}
              style={{
                borderTop: "3px dashed #241c3566",
                marginTop: 45,
                paddingTop: 31,
                fontSize: 43,
                letterSpacing: -1,
                color: i === 2 ? violet : ink,
              }}
            >
              ✓ {s}
            </Lift>
          ),
        )}
      </Lift>
      <Sound at={70} name="ding" />
    </AbsoluteFill>
  );
}
function BookFilm() {
  return (
    <Spot
      score="Books"
      bg={paper}
      ink={ink}
      color={lemon}
      scenes={[
        ["Next on the shelf", <Opening />],
        ["Browse titles", <Browse />],
        ["Search by title", <Search />],
        ["Add to cart", <Cart />],
        ["Order summary", <Checkout />],
        ["BooKeeper", <Opening end />],
      ]}
    />
  );
}
export const BookComposition = () => (
  <Composition
    id="BooKeeper"
    component={BookFilm}
    durationInFrames={900}
    fps={30}
    width={1920}
    height={1080}
  />
);
