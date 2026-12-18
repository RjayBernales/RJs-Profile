import {
  AbsoluteFill,
  Audio,
  Sequence,
  staticFile,
  useCurrentFrame,
} from "remotion";
import type { CSSProperties, ReactNode } from "react";
import { Film, Picture, ease, pos } from "./Film";

export function Photo({
  name,
  style,
  focus = "center",
  zoom = 0.09,
}: {
  name: string;
  style?: CSSProperties;
  focus?: string;
  zoom?: number;
}) {
  const f = useCurrentFrame();
  return (
    <div
      style={{
        ...pos(0, 0),
        width: 1920,
        height: 1080,
        overflow: "hidden",
        ...style,
      }}
    >
      <Picture
        file={"series/" + name}
        style={{
          width: "100%",
          height: "100%",
          objectFit: "cover",
          objectPosition: focus,
          transform: "scale(" + (1 + (zoom * f) / 180) + ")",
        }}
      />
    </div>
  );
}

export function Spot({
  score,
  color,
  bg,
  ink,
  scenes,
}: {
  score: string;
  color: string;
  bg: string;
  ink: string;
  scenes: [string, ReactNode][];
}) {
  const beats = [0, 120, 300, 480, 630, 780, 900];
  return (
    <Film score={score} color={color} background={bg}>
      {scenes.map(([name, children], i) => (
        <Sequence
          key={name}
          name={name}
          from={beats[i]}
          durationInFrames={beats[i + 1] - beats[i]}
        >
          <AbsoluteFill style={{ color: ink, overflow: "hidden" }}>
            {children}
          </AbsoluteFill>
        </Sequence>
      ))}
    </Film>
  );
}
export function Sound({
  at,
  name = "pop",
}: {
  at: number;
  name?: "pop" | "click" | "ding" | "chime";
}) {
  return (
    <Sequence from={at} name={name}>
      <Audio src={staticFile("audio/sfx-" + name + ".wav")} volume={0.23} />
    </Sequence>
  );
}
export function Route({
  path,
  color,
  width = 8,
  delay = 15,
  duration = 72,
}: {
  path: string;
  color: string;
  width?: number;
  delay?: number;
  duration?: number;
}) {
  const p = ease(useCurrentFrame(), delay, delay + duration);
  return (
    <path
      d={path}
      pathLength={1}
      fill="none"
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeDasharray="1"
      strokeDashoffset={1 - p}
    />
  );
}
export const serif = "Georgia, 'Liberation Serif', serif";
