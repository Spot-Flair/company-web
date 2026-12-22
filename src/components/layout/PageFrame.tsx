import CtaBand from "@/components/layout/cta/CtaBand";
import TalkBand from "@/components/layout/cta/TalkBand";
import Footer from "@/components/layout/footer/Footer";
import PageAnimations from "@/components/animation/PageAnimations";

type Props = {
  /** "talk": headline with falling tags. "gallery": headline with a drifting picture strip. */
  cta?: "talk" | "gallery" | false;
  footer?: "full" | "minimal";
};

/** Page-end block used by every route: optional CTA band + footer variant. */
export default function PageFrame({ cta = "talk", footer = "full" }: Props) {
  return (
    <>
      {cta === "talk" && <TalkBand />}
      {cta === "gallery" && <CtaBand />}
      <Footer variant={footer} />
      <PageAnimations />
    </>
  );
}
