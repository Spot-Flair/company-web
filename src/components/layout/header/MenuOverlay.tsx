"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { gsap, useGSAP, prefersReducedMotion } from "@/lib/gsap";
import Logo from "@/components/ui/Logo";
import { ArrowRight } from "@/components/ui/Icons";
import { nav, site } from "@/data/site";
import ExternalLink from "@/components/ui/ExternalLink";
import { pad2 } from "@/lib/format";
import Media from "@/components/ui/Media";
import { photos } from "@/data/media";
import "@/components/layout/header/MenuOverlay.css";

export default function MenuOverlay({ open, onClose }: { open: boolean; onClose: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();

  useGSAP(
    () => {
      const quick = prefersReducedMotion();
      tl.current = gsap
        .timeline({ paused: true, defaults: { ease: "power4.inOut" } })
        .set(root.current, { autoAlpha: 1 })
        .fromTo(".menu-dark", { opacity: 0 }, { opacity: 1, duration: quick ? 0 : 0.5 })
        .fromTo(".menu-panel", { xPercent: 100 }, { xPercent: 0, duration: quick ? 0 : 0.9 }, 0)
        .fromTo(".menu-row", { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: quick ? 0 : 0.8, stagger: 0.06, ease: "power3.out" }, quick ? 0 : 0.35)
        .fromTo(".menu-fade", { opacity: 0 }, { opacity: 1, duration: quick ? 0 : 0.6, ease: "none" }, quick ? 0 : 0.6);
      // Opened on first mount (the overlay is lazy-loaded by the click that opens it).
      if (open) {
        document.documentElement.classList.add("menu-open");
        tl.current.play();
        gsap.set(root.current, { autoAlpha: 1 });
        closeBtn.current?.focus({ preventScroll: true });
      }
    },
    { scope: root },
  );

  const first = useRef(true);
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    const t = tl.current;
    if (!t) return;
    if (open) {
      document.documentElement.classList.add("menu-open");
      t.timeScale(1).play();
      gsap.set(root.current, { autoAlpha: 1 }); // visible at once, so it can take focus
      closeBtn.current?.focus({ preventScroll: true });
    } else {
      t.timeScale(1.4).reverse().eventCallback("onReverseComplete", () => {
        document.documentElement.classList.remove("menu-open");
        gsap.set(root.current, { autoAlpha: 0 });
      });
    }
  }, [open]);

  const lastPath = useRef(pathname);
  useEffect(() => {
    // close on navigation (not on first mount)
    if (lastPath.current !== pathname) {
      lastPath.current = pathname;
      onClose();
    }
  }, [pathname, onClose]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  return (
    <div
      ref={root}
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      style={{ position: "fixed", inset: 0, zIndex: 900, visibility: "hidden", opacity: 0 }}
    >
      <div className="menu-dark" style={{ position: "absolute", inset: 0, background: "var(--bg-deep)" }}>
        <div className="menu-fade menu-photo" style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: "40%" }}>
          <Media src={photos.officeA} sizes="40vw" sx={{ position: "absolute", inset: 0, "&::before": { content: '""', position: "absolute", inset: 0, zIndex: 1, background: "linear-gradient(180deg, var(--bg-deep) 0%, color-mix(in srgb, var(--bg-deep) 30%, transparent) 30%, color-mix(in srgb, var(--bg-deep) 30%, transparent) 70%, var(--bg-deep) 100%)" } }} />
        </div>
        <div className="menu-fade menu-left" style={{ position: "absolute", left: "var(--pad)", top: 0, height: "var(--header-h)", display: "flex", alignItems: "center", color: "var(--fg)", zIndex: 2 }}>
          <Logo />
        </div>
      </div>

      <div className="menu-panel" style={{ position: "absolute", top: 0, right: 0, bottom: 0, width: "60%", background: "var(--beige)", color: "var(--ink)", overflowY: "auto", display: "flex", flexDirection: "column", padding: "0 var(--pad) 0 clamp(24px,4.6vw,100px)" }}>
        <div style={{ height: "var(--header-h)", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <p className="mono" style={{ margin: 0, color: "var(--ink-soft)", display: "flex", gap: 8 }}>
            <span aria-hidden="true">☄️</span>
            <span>{site.tagline[0]}<br />{site.tagline[1]}</span>
          </p>
          <button ref={closeBtn} type="button" onClick={onClose} aria-label="Close menu" style={{ background: "none", border: 0, padding: 8, color: "var(--ink)" }}>
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none"><path d="m4 4 32 32M36 4 4 36" stroke="currentColor" strokeWidth="2" /></svg>
          </button>
        </div>

        <div className="menu-grid" style={{ display: "grid", gridTemplateColumns: "minmax(0,1.9fr) minmax(0,1fr)", gap: "clamp(24px,5vw,100px)", marginTop: "clamp(24px,7vh,100px)" }}>
          <ul style={{ listStyle: "none", margin: 0, padding: 0, borderTop: "1px solid var(--ink-soft)" }}>
            {nav.map((item, i) => (
              <li key={item.label} className="menu-row" style={{ borderBottom: "1px solid var(--ink-soft)" }}>
                <Link href={item.href} className="menu-item">
                  <span className="mono menu-num">/ {pad2(i + 1)}</span>
                  <span className="menu-label">{item.label}</span>
                  <ArrowRight size={16} />
                </Link>
              </li>
            ))}
          </ul>

          <div className="mono menu-fade menu-info" style={{ color: "var(--ink-soft)", lineHeight: 1.7 }}>
            <p style={{ margin: 0 }}>{site.email}</p>
            <p style={{ margin: "26px 0" }}>Available worldwide</p>
            <p style={{ margin: 0 }}>{site.socials.map((s) => (<ExternalLink key={s.label} href={s.href} style={{ display: "block" }}>{s.label}</ExternalLink>))}</p>
          </div>
        </div>

        <div className="mono menu-fade menu-foot" style={{ marginTop: "auto", padding: "40px 0 28px", display: "flex", justifyContent: "space-between", gap: 20, color: "var(--ink-soft)", flexWrap: "wrap" }}>
          <span style={{ whiteSpace: "nowrap" }}>{site.summary}</span>
          <span>Copyright {site.name} &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ©{site.year}</span>
        </div>
      </div>
    </div>
  );
}
