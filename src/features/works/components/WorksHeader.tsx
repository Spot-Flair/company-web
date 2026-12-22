import Breadcrumb from "@/components/ui/Breadcrumb";
import Tags from "@/components/ui/Tags";
import "./WorksList.css";

const topics = ["Websites", "UI/UX design", "Development", "Mobile apps", "Cloud", "AI"];

export default function WorksHeader({ count }: { count: number }) {
  return (
    <section className="container wl-head">
      <Breadcrumb current="Works" />
      <div className="wl-title">
        <div>
          <h1 data-split>
            Works<sup className="mono">({count})</sup>
          </h1>
          <p data-reveal>
            Innovative design <span className="hl">and cutting-edge development</span>
          </p>
        </div>
        <div data-reveal="fade">
          <Tags items={topics} align="right" />
        </div>
      </div>
    </section>
  );
}
