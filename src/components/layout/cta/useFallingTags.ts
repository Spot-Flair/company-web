"use client";

import { gsap, useGSAP, MOTION_OK, ScrollTrigger } from "@/lib/gsap";
import { createBox, grabAt, pose, push, step, type Box, type Grab } from "@/lib/boxPhysics";

/** Drops every `.tb-tag` inside `root` into it; they can then be pushed and thrown about. */
export function useFallingTags(root: React.RefObject<HTMLElement | null>) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION_OK, () => {
        const wrap = root.current;
        if (!wrap) return;
        const slots = gsap.utils.toArray<HTMLElement>(".tb-tag", wrap);
        let boxes: Box[] = [];
        let grab: Grab | null = null;
        let last: { x: number; y: number } | null = null;
        let width = 0;
        let height = 0;
        let dropped = false;
        let visible = false;
        let calm = 0;
        let age = 0;

        const wake = () => {
          calm = 0;
          age = 0;
        };
        const draw = () =>
          boxes.forEach((box, i) => {
            const { x, y, angle } = pose(box);
            slots[i].style.transform = `translate(${x - box.w / 2}px, ${y - box.h / 2}px) rotate(${angle}rad)`;
          });

        const tick = () => {
          // Sleep once still for a second, or after 7s so a crowded pile can't keep trembling.
          if (!dropped || !visible || ((calm > 60 || age > 420) && !grab)) return;
          const steps = Math.min(3, Math.max(1, Math.round(gsap.ticker.deltaRatio(60))));
          for (let i = 0; i < steps; i++, age++) calm = step(boxes, width, height, grab) < 0.12 ? calm + 1 : 0;
          draw();
        };

        const drop = () => {
          width = wrap.clientWidth;
          height = wrap.clientHeight;
          boxes = slots.map((slot, i) => {
            const w = slot.offsetWidth;
            const h = slot.offsetHeight;
            const x = ((((i * 5) % slots.length) + 0.5) / slots.length) * width;
            // Mostly flat, some upside down, one standing on end.
            const angle = (i % 3 === 0 ? Math.PI : i === 7 ? Math.PI / 2 : 0) + gsap.utils.random(-0.15, 0.15);
            return createBox(Math.min(width - w / 2, Math.max(w / 2, x)), -h - gsap.utils.random(0, height), w, h, angle);
          });
          dropped = true;
          wake();
          draw();
        };

        wrap.classList.add("tb-live");
        slots.forEach((slot) => (slot.style.transform = "translate(0px, -200vh)"));

        const local = (e: PointerEvent) => {
          const r = wrap.getBoundingClientRect();
          return { x: e.clientX - r.left, y: e.clientY - r.top };
        };
        const down = (e: PointerEvent) => {
          const { x, y } = local(e);
          for (let i = boxes.length - 1; i >= 0 && !grab; i--) grab = grabAt(boxes[i], x, y);
          if (!grab) return;
          e.preventDefault();
          wrap.setPointerCapture(e.pointerId);
          wake();
        };
        const move = (e: PointerEvent) => {
          const { x, y } = local(e);
          if (grab) {
            grab.x = Math.min(width, Math.max(0, x));
            grab.y = Math.min(height, y);
          } else if (e.pointerType === "mouse" && last && push(boxes, x, y, x - last.x, y - last.y)) {
            wake();
          }
          last = { x, y };
        };
        const up = () => {
          grab = null;
          wake();
        };
        const leave = () => (last = null);
        wrap.addEventListener("pointerdown", down);
        wrap.addEventListener("pointermove", move);
        wrap.addEventListener("pointerup", up);
        wrap.addEventListener("pointercancel", up);
        wrap.addEventListener("pointerleave", leave);

        const io = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
        io.observe(wrap);
        ScrollTrigger.create({ trigger: wrap, start: "top 45%", once: true, onEnter: drop });
        const resize = new ResizeObserver(() => {
          if (dropped && wrap.clientWidth !== width) drop();
        });
        resize.observe(wrap);
        gsap.ticker.add(tick);

        return () => {
          gsap.ticker.remove(tick);
          io.disconnect();
          resize.disconnect();
          wrap.removeEventListener("pointerdown", down);
          wrap.removeEventListener("pointermove", move);
          wrap.removeEventListener("pointerup", up);
          wrap.removeEventListener("pointercancel", up);
          wrap.removeEventListener("pointerleave", leave);
          wrap.classList.remove("tb-live");
        };
      });
      return () => mm.revert();
    },
    { scope: root },
  );
}
