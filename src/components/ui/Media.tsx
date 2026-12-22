import Image from "next/image";
import Box from "@mui/material/Box";
import AutoVideo from "@/components/ui/AutoVideo";
import { photos, type Tone, type Video } from "@/data/media";
import type { SxProps, Theme } from "@mui/material/styles";

/**
 * Photo / video slot. Each `tone` has a gradient (shown while loading) and a
 * matching default photo; pass `src` or `video` to choose a specific asset.
 */
export type { Tone };

const tones: Record<Tone, string> = {
  ink: "linear-gradient(120deg, var(--surface) 0%, var(--bg) 55%, var(--bg-deep) 100%)",
  mono: "linear-gradient(140deg, color-mix(in srgb, var(--brand) 45%, var(--bg-deep)) 0%, var(--bg) 55%, var(--bg-deep) 100%)",
  steel: "linear-gradient(160deg, var(--dim) 0%, var(--bg) 55%, var(--bg-deep) 100%)",
  sand: "linear-gradient(180deg, color-mix(in srgb, var(--brand) 70%, var(--bg-deep)) 0%, var(--bg) 55%, var(--bg-deep) 100%)",
  fire: "linear-gradient(200deg, var(--surface) 0%, var(--bg) 55%, var(--bg-deep) 100%)",
  crimson: "linear-gradient(220deg, color-mix(in srgb, var(--brand) 45%, var(--bg-deep)) 0%, var(--bg) 55%, var(--bg-deep) 100%)",
  neon: "linear-gradient(120deg, var(--dim) 0%, var(--bg) 55%, var(--bg-deep) 100%)",
  sunset: "linear-gradient(140deg, color-mix(in srgb, var(--brand) 70%, var(--bg-deep)) 0%, var(--bg) 55%, var(--bg-deep) 100%)",
  forest: "linear-gradient(160deg, var(--surface) 0%, var(--bg) 55%, var(--bg-deep) 100%)",
  rose: "linear-gradient(180deg, color-mix(in srgb, var(--brand) 45%, var(--bg-deep)) 0%, var(--bg) 55%, var(--bg-deep) 100%)",
  gold: "linear-gradient(200deg, var(--dim) 0%, var(--bg) 55%, var(--bg-deep) 100%)",
  bonsai: "linear-gradient(220deg, color-mix(in srgb, var(--brand) 70%, var(--bg-deep)) 0%, var(--bg) 55%, var(--bg-deep) 100%)",
  aurora: "linear-gradient(120deg, var(--surface) 0%, var(--bg) 55%, var(--bg-deep) 100%)",
};

const defaults: Record<Tone, string> = {
  ink: photos.code, mono: photos.desk, steel: photos.teamTable, sand: photos.developer, fire: photos.coral,
  crimson: photos.coral, neon: photos.servers, sunset: photos.fluid, forest: photos.codeB, rose: photos.review,
  gold: photos.wireframe, bonsai: photos.whiteboard, aurora: photos.shapes,
};

const GRAIN =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .55 0'/></filter><rect width='100%' height='100%' filter='url(%23n)' opacity='.22'/></svg>\")";

type Props = {
  tone?: Tone;
  src?: string;
  video?: Video;
  alt?: string;
  ratio?: string;
  sizes?: string;
  /** Above the fold: load at once, ahead of other images. */
  eager?: boolean;
  grain?: boolean;
  sx?: SxProps<Theme>;
  className?: string;
  children?: React.ReactNode;
  "data-parallax"?: string;
};

export default function Media({
  tone = "ink",
  src,
  video,
  alt = "",
  ratio,
  sizes = "(max-width: 768px) 100vw, 50vw",
  eager,
  grain = true,
  sx,
  className,
  children,
  ...rest
}: Props) {
  return (
    <Box
      {...rest}
      className={className}
      role={alt ? "img" : undefined}
      aria-label={alt || undefined}
      aria-hidden={alt ? undefined : true}
      sx={[
        {
          position: "relative",
          overflow: "hidden",
          width: "100%",
          aspectRatio: ratio,
          background: tones[tone],
          "&::after": grain
            ? {
                content: '""',
                position: "absolute",
                inset: 0,
                backgroundImage: GRAIN,
                mixBlendMode: "overlay",
                opacity: 0.25,
                pointerEvents: "none",
              }
            : undefined,
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      {video ? (
        <AutoVideo {...video} sizes={sizes} eager={eager} />
      ) : (
        <Image src={src ?? defaults[tone]} alt={alt} fill sizes={sizes} {...(eager && { loading: "eager", fetchPriority: "high" })} style={{ objectFit: "cover" }} />
      )}
      {children}
    </Box>
  );
}
