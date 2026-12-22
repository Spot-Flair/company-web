/** Shared by the boot script, the preloader and anything that waits for the intro to finish. */
export const SEEN_KEY = "spotflair-seen";
export const READY_EVENT = "spotflair:ready";

/** Runs before paint: flags JS, skips the intro on repeat visits (no flash). */
export const bootScript = `(function(){try{var d=document.documentElement;d.classList.add('js');if(sessionStorage.getItem('${SEEN_KEY}'))d.classList.add('seen');if(matchMedia('(prefers-reduced-motion: reduce)').matches)d.classList.add('reduce')}catch(e){}})()`;
