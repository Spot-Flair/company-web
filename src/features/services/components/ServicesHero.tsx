import Breadcrumb from "@/components/ui/Breadcrumb";
import Media from "@/components/ui/Media";
import ScrollHint from "@/components/ui/ScrollHint";
import { videos } from "@/data/media";
import "@/features/services/services.css";

export default function ServicesHero() {
  return (
    <section className="sp-hero" aria-labelledby="sp-title">
      <div className="sp-video" data-parallax="0.1">
        <Media video={videos.typing} tone="ink" grain={false} sx={{ height: "100%" }} />
      </div>
      <div className="sp-head">
        <Breadcrumb current="Services" />
      </div>
      <div className="sp-copy">
        <p className="mono" data-reveal="fade">[ Services ]</p>
        <h1 id="sp-title" data-split>
          Software built for{" "}<br />
          <span>businesses worldwide</span>
        </h1>
      </div>
      <ScrollHint className="sp-scroll" />
    </section>
  );
}
