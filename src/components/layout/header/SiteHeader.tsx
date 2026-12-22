"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import Logo from "@/components/ui/Logo";
import { ArrowUpRight } from "@/components/ui/Icons";
import "@/components/layout/header/SiteHeader.css";

// The overlay is static content that's only needed after a click: split it out of the initial bundle.
const MenuOverlay = dynamic(() => import("@/components/layout/header/MenuOverlay"), { ssr: false });

export default function SiteHeader() {
  const ref = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        if (ref.current) ref.current.dataset.compact = window.scrollY > 80 ? "1" : "0";
        const root = document.documentElement;
        root.dataset.edge = window.scrollY > 80 && window.scrollY < root.scrollHeight - window.innerHeight - 40 ? "1" : "0";
        ticking = false;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const burger = useRef<HTMLButtonElement>(null);

  // While the menu dialog is open the rest of the page can't be focused or read.
  useEffect(() => {
    if (!open) return;
    const button = burger.current;
    const behind = document.querySelectorAll<HTMLElement>("body > .skip-link, #main, header");
    behind.forEach((el) => (el.inert = true));
    return () => {
      behind.forEach((el) => (el.inert = false));
      button?.focus({ preventScroll: true });
    };
  }, [open]);

  const openMenu = () => { setMounted(true); setOpen(true); };

  return (
    <>
      <header
        ref={ref}
        data-compact="0"
        style={{ position: "fixed", insetInline: 0, top: 0, zIndex: 800, height: "var(--header-h)", padding: "0 var(--pad)", display: "flex", alignItems: "center", justifyContent: "space-between", color: "var(--fg)", pointerEvents: "none" }}
      >
        <div className="hdr-item" style={{ pointerEvents: "auto" }}><Logo /></div>
        <nav aria-label="Header" style={{ display: "flex", alignItems: "center", gap: "clamp(16px,2.4vw,46px)" }}>
          <Link href="/contact" aria-label="Say hello" className="mono hdr-item hdr-hello" style={{ pointerEvents: "auto", display: "inline-flex", gap: 8, alignItems: "center", fontSize: "clamp(12px,.94vw,18px)", fontWeight: 500 }}>
            <span className="hello-text" data-scramble-hover>Say hello</span> <ArrowUpRight size={16} />
          </Link>
          <button
            ref={burger}
            type="button"
            onClick={openMenu}
            onMouseEnter={() => setMounted(true)}
            onFocus={() => setMounted(true)}
            aria-label="Open menu"
            aria-expanded={open}
            className="burger"
            style={{ pointerEvents: "auto", background: "none", border: 0, color: "inherit", padding: "14px 0", display: "grid", gap: 10, width: "clamp(40px,2.9vw,56px)" }}
          >
            <i /><i />
          </button>
        </nav>
      </header>
      {mounted && <MenuOverlay open={open} onClose={() => setOpen(false)} />}
    </>
  );
}
