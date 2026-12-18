import {
  AbsoluteFill,
  Audio,
  Easing,
  Img,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import type { CSSProperties, ReactNode } from "react";

export const ease = (frame: number, start = 0, end = 24) =>
  interpolate(frame, [start, end], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.2, 0.78, 0.19, 1),
  });
export const pos = (left: number, top: number): CSSProperties => ({
  position: "absolute",
  left,
  top,
});
export function Lift({
  children,
  delay = 0,
  style,
}: {
  children: ReactNode;
  delay?: number;
  style?: CSSProperties;
}) {
  const p = ease(useCurrentFrame(), delay, delay + 22);
  return (
    <div
      style={{ ...style, opacity: p, translate: "0 " + (1 - p) * 64 + "px" }}
    >
      {children}
    </div>
  );
}
export function Picture({
  file,
  style,
}: {
  file: string;
  style?: CSSProperties;
}) {
  return (
    <Img
      src={staticFile("promo/" + file)}
      style={{ display: "block", ...style }}
    />
  );
}
export function Phone({ file, scroll = 0 }: { file: string; scroll?: number }) {
  const f = useCurrentFrame();
  return (
    <div
      style={{
        width: 416,
        height: 875,
        padding: 10,
        borderRadius: 61,
        background: "linear-gradient(125deg,#f2f4fb,#555 30%,#111 60%,#bbb)",
        boxShadow: "0 36px 68px #0006",
        transform: "rotate(" + (6 - 8 * ease(f, 0, 120)) + "deg)",
      }}
    >
      <div
        style={{
          height: "100%",
          borderRadius: 52,
          overflow: "hidden",
          border: "6px solid #090a0e",
          background: "#111",
        }}
      >
        <Picture
          file={file}
          style={{
            width: "100%",
            translate: "0 -" + scroll * ease(f, 22, 129) + "px",
          }}
        />
      </div>
    </div>
  );
}
function Cut({ color }: { color: string }) {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        background: color,
        transform:
          "translateX(" +
          (-120 +
            240 *
              interpolate(f, [0, 16], [0, 1], { extrapolateRight: "clamp" })) +
          "%) skewX(-12deg)",
      }}
    />
  );
}
export function Film({
  children,
  score,
  color,
  background,
}: {
  children: ReactNode;
  score: string;
  color: string;
  background: string;
}) {
  return (
    <AbsoluteFill
      style={{
        fontFamily: "Arial, sans-serif",
        fontWeight: 700,
        color: "white",
        letterSpacing: -3,
        background,
      }}
    >
      {children}
      <Audio src={staticFile("audio/score-" + score + ".m4a")} />
      {[120, 300, 480, 630, 780].map((at, i) => (
        <Sequence
          key={at}
          name={"Transition " + (i + 1)}
          from={at - 8}
          durationInFrames={24}
        >
          <Cut color={color} />
          <Audio src={staticFile("audio/sfx-whoosh.wav")} volume={0.14} />
        </Sequence>
      ))}
    </AbsoluteFill>
  );
}
export function Kicker({
  children,
  color,
}: {
  children: ReactNode;
  color: string;
}) {
  return (
    <div
      style={{
        color,
        fontFamily: "monospace",
        fontSize: 31,
        textTransform: "uppercase",
        letterSpacing: 4,
      }}
    >
      {children}
    </div>
  );
}
export function Head({
  children,
  style,
}: {
  children: ReactNode;
  style?: CSSProperties;
}) {
  return (
    <Lift
      style={{ fontSize: 103, lineHeight: 1.01, letterSpacing: -5, ...style }}
    >
      {children}
    </Lift>
  );
}
export function Note({
  children,
  delay = 20,
  style,
}: {
  children: ReactNode;
  delay?: number;
  style?: CSSProperties;
}) {
  return (
    <Lift
      delay={delay}
      style={{
        fontSize: 43,
        lineHeight: 1.3,
        letterSpacing: -1,
        fontWeight: 400,
        ...style,
      }}
    >
      {children}
    </Lift>
  );
}
