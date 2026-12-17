import { Composition, Sequence, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { AudioTrack, Browser, Callout, Chips, DUR, EndCard, Eyebrow, Fade, FilmShell, FPS, Notice, Phone, Rise, clamp } from "./common";

const A = "#b18cff", A2 = "#6ab8ff", BG = "#100a22";
const PRODUCTS = [
  ["Lenovo Tab Pro", "₱19,156.18", "#8d7bff"],
  ["GRAYBACK AMD Ryzen 5", "₱54,334.99", "#5cc8ff"],
  ["Samsung Galaxy A36 5G", "₱17,920.50", "#7ee2a8"],
  ["DOQAUS Headphones", "₱1,606.46", "#ffb35c"],
] as const;

function ProductCards({ compact = false }: { compact?: boolean }) {
  const f = useCurrentFrame();
  return (
    <div style={{ display: "flex", gap: 24 }}>
      {PRODUCTS.map(([name, price, color], i) => (
        <div key={name} style={{ flex: 1, background: "#ffffff", color: "#17203a", borderRadius: 20, padding: compact ? "20px" : "26px",
          opacity: interpolate(f, [i * 11, i * 11 + 15], [0, 1], clamp), translate: `0 ${interpolate(f, [i * 11, i * 11 + 17], [52, 0], clamp)}px`, boxShadow: "0 24px 60px #0007" }}>
          <div style={{ height: compact ? 90 : 120, borderRadius: 14, background: `linear-gradient(145deg, ${color}33, ${color}11)`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: 54, height: 54, borderRadius: 14, background: color }} />
          </div>
          <div style={{ fontSize: compact ? 22 : 25, fontWeight: 700, marginTop: 16, lineHeight: 1.2 }}>{name}</div>
          <div style={{ fontSize: compact ? 21 : 24, color: "#2456c8", fontWeight: 800, marginTop: 7 }}>{price}</div>
          <div style={{ marginTop: 14, background: "#2456c8", color: "#fff", textAlign: "center", fontSize: 21, fontWeight: 700, padding: "10px", borderRadius: 9 }}>Add to Cart</div>
        </div>
      ))}
    </div>
  );
}

function Hook() {
  return (
    <Fade dur={4 * FPS} style={{ background: `linear-gradient(120deg, #2456c8, #7b3fd4)`, padding: "76px 96px" }}>
      <Eyebrow color="#ffe9a8">New arrivals are here</Eyebrow>
      <Rise><div style={{ fontSize: 108, fontWeight: 800, lineHeight: 1.02, letterSpacing: -3, marginTop: 24 }}>Tech you want.<br />Prices you trust.</div></Rise>
      <div style={{ marginTop: 52 }}><ProductCards compact /></div>
    </Fade>
  );
}

function Brand() {
  return (
    <Fade dur={3 * FPS} style={{ background: BG, alignItems: "center", justifyContent: "center", textAlign: "center" }}>
      <Rise><div style={{ fontSize: 118, fontWeight: 800, letterSpacing: -3 }}>Tech Bazaar <span style={{ color: A }}>PH</span></div></Rise>
      <Rise delay={10}><div style={{ fontSize: 35, color: "#e2dbf8", marginTop: 16 }}>A full storefront and PHP backend, built end to end</div></Rise>
    </Fade>
  );
}

function Desktop() {
  return (
    <Fade dur={5 * FPS} style={{ background: `radial-gradient(ellipse at 72% 40%, ${A}22, ${BG} 68%)`, padding: "60px 86px" }}>
      <Rise><div style={{ fontSize: 57, fontWeight: 700 }}>Browse. Cart. Checkout.</div></Rise>
      <div style={{ marginTop: 32 }}><Browser src="promo/techbazaar-desktop.png" height={610} /></div>
      <Callout x={760} y={560} tx={820} ty={390} title="FEATURED PRODUCTS" body="Real prices, real stock" color={A} delay={26} />
      <Callout x={1520} y={360} tx={1360} ty={300} title="YOUR CART" body="Saved per account" color={A2} delay={54} />
    </Fade>
  );
}

function CartScene() {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const count = Math.round(interpolate(f, [16, 3.4 * fps], [0, 3], clamp));
  const total = ["₱0.00", "₱19,156.18", "₱73,491.17", "₱75,097.63"][count];
  return (
    <Fade dur={5 * FPS} style={{ background: `linear-gradient(180deg, ${BG}, #07040f)`, padding: "72px 100px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div><Eyebrow color={A}>From browse to bought</Eyebrow><div style={{ fontSize: 62, fontWeight: 700, marginTop: 20 }}>The cart does the math.</div></div>
        <div style={{ background: "#ffffff10", border: "1px solid #ffffff26", borderRadius: 22, padding: "22px 32px", textAlign: "right" }}>
          <div style={{ fontSize: 27, color: "#cdc4f2" }}>Cart · {count} item{count === 1 ? "" : "s"}</div>
          <div style={{ fontSize: 52, fontWeight: 800, color: A }}>{total}</div>
        </div>
      </div>
      <div style={{ marginTop: 48 }}><ProductCards /></div>
      <div style={{ marginTop: 36, display: "flex", gap: 18 }}>
        {["Account", "Cart", "Checkout", "Order confirmed"].map((s, i) => (
          <div key={s} style={{ padding: "15px 24px", borderRadius: 99, fontSize: 26, fontWeight: 700,
            background: f > (0.8 + i * 0.7) * fps ? A : "#ffffff12", color: f > (0.8 + i * 0.7) * fps ? "#170d33" : "#cfc8ee",
            opacity: interpolate(f, [i * 10, i * 10 + 12], [0, 1], clamp) }}>{s}</div>
        ))}
      </div>
    </Fade>
  );
}

function PhoneScene() {
  return (
    <Fade dur={5 * FPS} style={{ background: `radial-gradient(ellipse at 78% 55%, ${A}26, ${BG} 66%)` }}>
      <div style={{ position: "absolute", left: 100, top: 0, bottom: 0, width: 760, display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <Eyebrow color={A}>Cross-platform shopping</Eyebrow>
        <div style={{ fontSize: 88, fontWeight: 700, lineHeight: 1.05, marginTop: 26 }}>Shop anywhere.<br /><span style={{ color: A }}>Sell everywhere.</span></div>
        <div style={{ marginTop: 36 }}><Chips color={A} /></div>
        <div style={{ marginTop: 46 }}><Notice title="Tech Bazaar PH · Order" body="Your order is confirmed. Thank you for shopping." color={A} delay={34} /></div>
      </div>
      <div style={{ position: "absolute", right: 150, top: 105 }}><Phone img="promo/techbazaar-mobile.png" /></div>
    </Fade>
  );
}

function Features() {
  return (
    <Fade dur={4 * FPS} style={{ background: BG, padding: "70px 88px" }}>
      <Eyebrow color={A}>Under the hood</Eyebrow>
      <div style={{ display: "flex", gap: 42, marginTop: 42 }}>
        <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 22 }}>
          {[["PHP + SQL backend", "Sessions, CRUD and orders"], ["Accounts & reviews", "Shoppers rate what they buy"], ["Responsive storefront", "Bootstrap from phone to desktop"]].map(([t, b], i) => (
            <Rise key={t} delay={i * 15}>
              <div style={{ padding: "29px 34px", borderRadius: 23, background: "#ffffff0f", border: "1px solid #ffffff22" }}>
                <div style={{ fontSize: 38, fontWeight: 700 }}><span style={{ color: A, marginRight: 15 }}>{String(i + 1).padStart(2, "0")}</span>{t}</div>
                <div style={{ fontSize: 28, color: "#d9d2f5", marginTop: 7 }}>{b}</div>
              </div>
            </Rise>
          ))}
        </div>
        <div style={{ width: 740 }}><Browser src="promo/techbazaar-desktop.png" height={430} /></div>
      </div>
    </Fade>
  );
}

export function TechBazaarFilm() {
  return (
    <FilmShell bg={BG}>
      <Sequence durationInFrames={4 * FPS}><Hook /></Sequence>
      <Sequence from={4 * FPS} durationInFrames={3 * FPS}><Brand /></Sequence>
      <Sequence from={7 * FPS} durationInFrames={5 * FPS}><Desktop /></Sequence>
      <Sequence from={12 * FPS} durationInFrames={5 * FPS}><CartScene /></Sequence>
      <Sequence from={17 * FPS} durationInFrames={5 * FPS}><PhoneScene /></Sequence>
      <Sequence from={22 * FPS} durationInFrames={4 * FPS}><Features /></Sequence>
      <Sequence from={26 * FPS} durationInFrames={4 * FPS}><EndCard brand="Tech Bazaar PH" tagline="Affordable tech you can trust." color={A} color2={A2} bg={BG} /></Sequence>
      <AudioTrack music="audio/music2-techbazaar.wav" cuts={[4 * FPS, 7 * FPS, 12 * FPS, 17 * FPS, 22 * FPS, 26 * FPS]} />
    </FilmShell>
  );
}

export const TechBazaarComposition = () => (
  <Composition id="TechBazaarPH" component={TechBazaarFilm} durationInFrames={DUR} fps={FPS} width={1920} height={1080} />
);
