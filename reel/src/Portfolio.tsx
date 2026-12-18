import { AbsoluteFill, Composition, Sequence, useCurrentFrame } from "remotion";
import { Film, Kicker, Lift, Note, Picture, ease, pos } from "./Film";
import type { ReactNode } from "react";
const peach = "#ffb377",
  cream = "#fff3df",
  ink = "#140f16";
function Title({
  children,
  size = 109,
}: {
  children: ReactNode;
  size?: number;
}) {
  return (
    <Lift
      style={{
        fontFamily: "Georgia, serif",
        fontWeight: 400,
        lineHeight: 1.04,
        fontSize: size,
        letterSpacing: -5,
        marginTop: 35,
      }}
    >
      {children}
    </Lift>
  );
}
function Signature({ contact = false }: { contact?: boolean }) {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(ellipse at 76% 54%,#a55136,#341826 33%,#110e16 70%)",
        color: cream,
      }}
    >
      <svg width="1920" height="1080" style={pos(0, 0)}>
        {Array.from({ length: 16 }, (_, i) => (
          <path
            key={i}
            d={
              "M-20 " +
              (930 + i * 10) +
              "Q750 " +
              (890 + 100 * Math.sin(f * 0.022 + i * 0.08)) +
              " 1210 " +
              (560 + i * 10) +
              "T2000 " +
              (47 + i * 17)
            }
            fill="none"
            stroke={peach}
            strokeWidth="2"
            opacity=".26"
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset={1 - ease(f, 0, 97)}
          />
        ))}
      </svg>
      <div
        style={{
          ...pos(530, -664),
          transformOrigin: "930px 1690px",
          scale: String(1 + f * 0.00042),
        }}
      >
        <Picture
          file="Profile.jpg"
          style={{
            clipPath:
              'path("M318 960 L315 909 Q315 894 327 843 Q326 801 339 787 L403 736 Q408 709 442 673 L438 646 L421 638 Q407 628 407 594 L413 591 L403 571 L399 548 L397 544 Q395 528 401 519 Q405 490 433 479 Q449 469 472 474 Q514 457 541 474 Q562 487 569 522 L568 526 L572 533 L562 568 Q580 561 576 596 L571 608 Q573 645 557 667 L593 684 L607 696 Q650 705 659 723 L681 760 Q689 775 694 812 L711 864 L725 899 L719 924 Q732 921 735 928 L737 960Z")',
            transform: "scale(1.82)",
            transformOrigin: "0 0",
          }}
        />
      </div>
      <AbsoluteFill
        style={{ background: "linear-gradient(transparent 74%,#100d16cc)" }}
      />
      <Picture file="rj.svg" style={{ ...pos(113, 97), width: 145 }} />
      <div style={pos(120, 325)}>
        <Kicker color={peach}>
          {contact
            ? "RJ Bernales   /   Bukidnon, Philippines"
            : "Bukidnon, Philippines"}
        </Kicker>
        <Title size={contact ? 116 : 162}>
          {contact ? (
            <>
              Let’s talk about
              <br />
              your project.
            </>
          ) : (
            "RJ Bernales"
          )}
        </Title>
        <Note
          delay={14}
          style={{ color: peach, fontSize: contact ? 55 : 64, marginTop: 30 }}
        >
          {contact ? "rainieljevson@gmail.com" : "Selected projects"}
        </Note>
        {!contact && (
          <Note delay={35} style={{ marginTop: 28 }}>
            I build web apps and connected devices.
          </Note>
        )}
      </div>
    </AbsoluteFill>
  );
}
function Tour() {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{ background: cream, color: ink, padding: "68px 116px" }}
    >
      <Title size={93}>From a sensor to a screen.</Title>
      <Lift
        delay={8}
        style={{
          ...pos(122, 275),
          width: 1680,
          height: 761,
          borderRadius: 26,
          overflow: "hidden",
          boxShadow: "0 24px 65px #431f2930",
        }}
      >
        <Picture
          file="portfolio-desktop.png"
          style={{
            width: "100%",
            transformOrigin: "25% 50%",
            scale: String(1 + 0.53 * ease(f, 48, 130)),
          }}
        />
      </Lift>
    </AbsoluteFill>
  );
}
function Greenhouse() {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(135deg,#091524,#102a40)",
        color: cream,
      }}
    >
      <div style={pos(110, 226)}>
        <Kicker color={peach}>LPMAS / Team project</Kicker>
        <Title size={98}>
          A lamp left on
          <br />
          after dark.
        </Title>
        <Note style={{ marginTop: 45 }}>
          I worked on charts and alerts
          <br />
          that help growers spot it.
        </Note>
        <Note delay={62} style={{ color: peach, fontSize: 34, marginTop: 60 }}>
          Simulated greenhouse readings
        </Note>
      </div>
      <Lift
        delay={5}
        style={{
          ...pos(875, 143),
          width: 1250,
          height: 787,
          borderRadius: 31,
          overflow: "hidden",
          border: "2px solid #497085",
        }}
      >
        <Picture
          file="lpmas.webp"
          style={{
            ...pos(-55, -50),
            width: 1660,
            scale: String(1 + 0.25 * ease(f, 30, 137)),
            transformOrigin: "43% 48%",
          }}
        />
      </Lift>
      <Lift
        delay={78}
        style={{
          ...pos(1112, 742),
          color: ink,
          background: peach,
          padding: "35px 51px",
          fontSize: 46,
          letterSpacing: -1,
          borderRadius: 21,
        }}
      >
        Light above the night limit
      </Lift>
    </AbsoluteFill>
  );
}
function Pond() {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ background: "#d5f6ed", color: "#08363b" }}>
      <div
        style={{
          ...pos(98, 0),
          width: 725,
          height: 1080,
          background: "#0c575a",
          overflow: "hidden",
        }}
      >
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            style={{
              ...pos(320, 486),
              border: "4px solid #d5f6ed99",
              width: 90,
              height: 90,
              borderRadius: "50%",
              scale: String(1 + ((f + i * 45) % 180) / 14),
              opacity: 1 - ((f + i * 45) % 180) / 180,
            }}
          />
        ))}
      </div>
      <Lift
        style={{
          ...pos(62, 196),
          width: 900,
          height: 675,
          borderRadius: 24,
          overflow: "hidden",
          boxShadow: "0 28px 70px #00393844",
        }}
      >
        <Picture
          file="pond.webp"
          style={{ width: 1340, translate: -(ease(f, 10, 108) * 169) + "px 0" }}
        />
      </Lift>
      <div style={pos(1056, 260)}>
        <Kicker color="#126356">PondWise</Kicker>
        <Title size={97}>
          A notebook
          <br />
          for the pond.
        </Title>
        <Note style={{ marginTop: 41 }}>
          Log feed, fish stock and water
          <br />
          checks in the browser.
        </Note>
      </div>
    </AbsoluteFill>
  );
}
function Debug() {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{ padding: "97px 125px", color: cream }}>
      <Kicker color={peach}>FieldFix / Station simulator</Kicker>
      <Title size={87}>How do you know the fix worked?</Title>
      <Lift
        delay={7}
        style={{
          ...pos(120, 319),
          width: 1035,
          height: 668,
          overflow: "hidden",
          borderRadius: 20,
        }}
      >
        <Picture
          file="fieldfix-desktop.png"
          style={{
            width: "100%",
            translate: "0 " + -165 * ease(f, 28, 117) + "px",
          }}
        />
      </Lift>
      <div style={pos(1253, 430)}>
        <Kicker color={peach}>Fresh readings</Kicker>
        <div style={{ fontSize: 168, fontWeight: 400, marginTop: 26 }}>
          {Math.min(3, Math.floor(f / 27))} / 3
        </div>
        <Note delay={85} style={{ color: "#8ee6bd" }}>
          Delivery restored.
        </Note>
      </div>
    </AbsoluteFill>
  );
}
export function PortfolioFilm() {
  return (
    <Film score="P" color={peach} background={ink}>
      <Sequence name="Meet RJ" durationInFrames={120}>
        <Signature />
      </Sequence>
      <Sequence name="The portfolio" from={120} durationInFrames={180}>
        <Tour />
      </Sequence>
      <Sequence name="Greenhouse alerts" from={300} durationInFrames={180}>
        <Greenhouse />
      </Sequence>
      <Sequence name="Pond records" from={480} durationInFrames={150}>
        <Pond />
      </Sequence>
      <Sequence name="Verify a repair" from={630} durationInFrames={150}>
        <Debug />
      </Sequence>
      <Sequence name="Contact RJ" from={780} durationInFrames={120}>
        <Signature contact />
      </Sequence>
    </Film>
  );
}
export const PortfolioComposition = () => (
  <Composition
    id="RJsPortfolio"
    component={PortfolioFilm}
    durationInFrames={900}
    fps={30}
    width={1920}
    height={1080}
  />
);
