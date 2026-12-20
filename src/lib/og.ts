import { readFileSync } from "node:fs";
import { join } from "node:path";

export const OG_COLORS = {
  board: "#1e3a2f",
  paper: "#f3ead6",
  paperLight: "#fbf5e6",
  ink: "#17150f",
  stamp: "#bf3426",
  mark: "#e7c94a",
};

type OgFont = {
  name: string;
  data: ArrayBuffer;
  weight: 400 | 600 | 700;
  style: "normal";
};

const FONT_FILES: { file: string; name: string; weight: OgFont["weight"] }[] = [
  { file: "Anton-Regular.ttf", name: "Anton", weight: 400 },
  { file: "Barlow-Regular.ttf", name: "Barlow", weight: 400 },
  { file: "Barlow-SemiBold.ttf", name: "Barlow", weight: 600 },
  { file: "Barlow-Bold.ttf", name: "Barlow", weight: 700 },
];

let cached: OgFont[] | null = null;

// TTF files live in src/assets/og and are traced into the serverless bundle via
// outputFileTracingIncludes in next.config.ts.
export function loadOgFonts(): OgFont[] | undefined {
  if (cached) return cached;
  try {
    const dir = join(process.cwd(), "src/assets/og");
    cached = FONT_FILES.map(({ file, name, weight }) => {
      const buffer = readFileSync(join(dir, file));
      const data = buffer.buffer.slice(
        buffer.byteOffset,
        buffer.byteOffset + buffer.byteLength
      ) as ArrayBuffer;
      return { name, data, weight, style: "normal" as const };
    });
    return cached;
  } catch {
    // Fall back to the default font rather than failing the image route.
    return undefined;
  }
}
