"use client";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { ScrambleTextPlugin } from "gsap/ScrambleTextPlugin";

// Plugins are registered once, when a client component first imports this module.
if (typeof window !== "undefined") gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText, ScrambleTextPlugin);

export { gsap, useGSAP, ScrollTrigger, SplitText };
export { prefersReducedMotion, MOTION_OK } from "./motion";
