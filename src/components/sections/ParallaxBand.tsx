import Media, { type Tone } from "@/components/ui/Media";
import "./ParallaxBand.css";

type Props = {
  src?: string;
  video?: { src: string; poster: string };
  tone?: Tone;
  alt?: string;
  /** Adds a slow continuous zoom to a still picture. */
  drift?: boolean;
  /** Extra class to change the band's height. */
  className?: string;
};

/** Full-width picture or video that moves slower than the page. */
export default function ParallaxBand({ drift, className = "", ...media }: Props) {
  return (
    <div className={`band ${drift ? "band-drift" : ""} ${className}`}>
      <div className="band-move" data-parallax="0.12">
        <Media {...media} grain={false} sizes="100vw" sx={{ height: "100%" }} />
      </div>
    </div>
  );
}
