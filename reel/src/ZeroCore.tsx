// ZERO's particle renderer, adapted from ZERO/src/Core.tsx to use the video clock.
import { useLayoutEffect, useRef } from "react";
import { useCurrentFrame } from "remotion";

export function ZeroCore({ size = 900 }: { size?: number }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const f = useCurrentFrame();
  const draw = useRef<((time: number, strength: number) => void) | null>(null);
  useLayoutEffect(() => {
    const ctx = canvas.current!.getContext("2d")!;
    const pixels = 1000;
    let seed = 74;
    function random() {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    }
    const { sin, cos, PI } = Math,
      tau = PI * 2;
    // Sample a spherical shell with a sparse cloud extending outside the surface.
    const points = Array.from({ length: 20500 }, (_, i) => {
      const y = random() * 2 - 1,
        a = random() * tau,
        r = Math.sqrt(1 - y * y);
      return {
        x: cos(a) * r,
        y,
        z: sin(a) * r,
        s: i < 16700 ? 1 + (random() - 0.5) * 0.035 : random() * 1.32,
        w: random(),
      };
    });
    const dial = document.createElement("canvas");
    dial.width = dial.height = 1200;
    const d = dial.getContext("2d")!;
    d.translate(600, 600);
    d.scale(2, 2);
    function arc(
      r: number,
      start: number,
      end: number,
      color: string,
      width = 1,
    ) {
      d.beginPath();
      d.arc(0, 0, r, start, end);
      d.strokeStyle = color;
      d.lineWidth = width;
      d.stroke();
    }
    for (const r of [214, 226, 254, 279]) arc(r, 0, tau, "#27618477", 0.7);
    for (let i = 0; i < 240; i++) {
      const a = (tau * i) / 240;
      arc(264, a, a + 0.003, i % 10 ? "#5086a4aa" : "#9ddfff", i % 10 ? 5 : 13);
      if (i % 2 === 0) arc(220, a, a + 0.004, "#458eb8", 2);
    }
    for (let i = 0; i < 4; i++) {
      const a = (i * PI) / 2;
      arc(243, a + 0.12, a + 0.54, "#2883a7", 1.5);
      arc(243, a + 0.57, a + 1.42, "#23435e");
      arc(244, a + 0.13, a + 0.23, "#70edff", 3);
      arc(279, a - 0.23, a + 0.23, "#377298", 1.2);
      d.save();
      d.rotate(a);
      d.fillStyle = "#84eaff";
      d.beginPath();
      d.moveTo(272, 0);
      d.lineTo(282, -4);
      d.lineTo(282, 4);
      d.fill();
      d.restore();
    }
    // Project the rotating surface into a light buffer. Accumulation makes the folds glow.
    const texture = document.createElement("canvas");
    const size = 800;
    texture.width = texture.height = size;
    const tctx = texture.getContext("2d")!,
      frame = tctx.createImageData(size, size);
    const light = new Float32Array(size * size);
    function dot(x: number, y: number, power: number) {
      const u = x + 400,
        v = y + 400,
        k = (v | 0) * size + (u | 0),
        fx = u % 1,
        fy = v % 1;
      light[k] += power * (1 - fx) * (1 - fy);
      light[k + 1] += power * fx * (1 - fy);
      light[k + size] += power * (1 - fx) * fy;
      light[k + size + 1] += power * fx * fy;
    }

    draw.current = (time, strength) => {
      ctx.setTransform(
        pixels / 600,
        0,
        0,
        pixels / 600,
        pixels / 2,
        pixels / 2,
      );
      ctx.clearRect(-300, -300, 600, 600);
      ctx.drawImage(dial, -300, -300, 600, 600);
      light.fill(0);
      const s = sin(time * 0.37),
        c = cos(time * 0.37),
        radius = 283 + strength * 12;
      for (const p of points) {
        const x = p.x * c + p.z * s,
          z = p.z * c - p.x * s;
        const r =
          radius *
          p.s *
          (1 +
            0.04 * sin(6 * x + time) * cos(p.y * 5 - 2 * z + time) +
            0.037 * cos(6 * z + p.y * 4 - time));
        dot(x * r, p.y * r, (p.w ** 4 * 430 + 65) * (1 + 0.61 * z));
      }
      // Flowing filaments wrap around the core at different inclinations.
      for (let band = 0; band < 4; band++) {
        const tilt = [-0.36, 0.63, -0.93, 0.14][band] + 0.16 * sin(time + band),
          a = cos(tilt),
          b = sin(tilt);
        for (let j = 0; j < 26; j++) {
          for (let i = 0; i < 720; i++) {
            const u = (i * tau) / 720;
            const v =
              0.32 * sin(2 * u + time + band * 2 + j * 0.038) +
              0.14 * cos(3 * u - time + band) +
              0.009 * (j - 13);
            const r =
              radius * (0.96 + 0.055 * cos(4 * u + time + band + j * 0.04));
            const x = cos(u) * cos(v) * r,
              y = sin(v) * r;
            dot(
              a * x - b * y,
              b * x + a * y,
              (28 + 52 * (1 + sin(u))) * (j % 6 === 0 ? 1.9 : 0.62),
            );
          }
        }
      }
      for (let i = 0; i < light.length; i++) {
        const val = light[i],
          k = 4 * i;
        if (val < 1) {
          frame.data[k + 3] = 0;
          continue;
        }
        frame.data[k] = Math.max(12, val * 0.33 - 48);
        frame.data[k + 1] = 113 + val * 0.47;
        frame.data[k + 2] = 255;
        frame.data[k + 3] = val * 1.6;
      }
      tctx.putImageData(frame, 0, 0);
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.globalAlpha = 0.58;
      ctx.filter = "blur(5px)";
      ctx.drawImage(texture, -250, -250, 500, 500);
      ctx.filter = "none";
      ctx.globalAlpha = 1;
      ctx.drawImage(texture, -250, -250, 500, 500);
      ctx.restore();
    };
  }, []);
  useLayoutEffect(() => {
    draw.current?.(f * 0.053, 0.38 + 0.3 * Math.sin(f * 0.16));
  }, [f]);
  return (
    <canvas
      ref={canvas}
      width={1000}
      height={1000}
      style={{ width: size, height: size }}
    />
  );
}
