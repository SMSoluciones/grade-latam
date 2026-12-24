import { useLayoutEffect, useRef } from "react";

export default function useHeroScroll(enabled) {
  const wrapper = useRef(null);
  const progress = useRef(0);

  useLayoutEffect(() => {
    if (!enabled) return;
    const section = wrapper.current;
    const header = section.querySelector("header");
    const content = header.querySelector(".section-shell");
    const root = document.documentElement;
    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = section.getBoundingClientRect();
      const height = header.offsetHeight;
      const distance = rect.height - height;
      // Let tall headers scroll far enough to expose the scene before pinning it.
      const top = Math.min(0, window.innerHeight - height);
      const travel = Math.max(0, top - rect.top);
      const value = distance > 0 ? Math.min(1, travel / (distance + window.innerHeight * 0.55)) : 0;
      const angle = Math.min(1, value * 1.6);
      progress.current = angle * angle * (3 - 2 * angle);
      const fade = value * value * (3 - 2 * value);
      const nav = distance > 0
        ? Math.min(1, Math.max(0, 1 - value * 3, (window.innerHeight - rect.bottom) / 180))
        : 1;

      header.style.top = top + "px";
      content.style.opacity = 1 - fade;
      content.style.filter = fade > 0 && fade < 1 ? `blur(${fade * 10}px)` : "none";
      content.inert = fade >= 0.98;
      content.toggleAttribute("data-faded", fade === 1);
      root.style.setProperty("--hero-nav-opacity", nav);
      root.style.setProperty("--hero-nav-visibility", nav ? "visible" : "hidden");
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const observer = new ResizeObserver(schedule);
    observer.observe(section);
    observer.observe(header);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    update();
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      root.style.removeProperty("--hero-nav-opacity");
      root.style.removeProperty("--hero-nav-visibility");
      content.style.removeProperty("opacity");
      content.style.removeProperty("filter");
      content.removeAttribute("data-faded");
      content.inert = false;
      header.style.removeProperty("top");
      progress.current = 0;
    };
  }, [enabled]);

  return { wrapper, progress };
}
