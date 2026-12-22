import SiteHeader from "@/components/layout/header/SiteHeader";
import Cursor from "@/components/layout/Cursor";
import Preloader from "@/components/layout/Preloader";
import ScrambleHover from "@/components/animation/ScrambleHover";

/** Chrome shared by every page: header + menu, cursor, animator, intro. */
export default function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a href="#main" className="skip-link">Skip to content</a>
      <Preloader />
      <SiteHeader />
      <main id="main">{children}</main>
      <div className="edge-blur" aria-hidden="true" />
      <ScrambleHover />
      <Cursor />
    </>
  );
}
