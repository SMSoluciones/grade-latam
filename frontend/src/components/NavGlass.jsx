import { useLayoutEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { gsap } from "gsap";
import "./NavGlass.css";

export default function NavGlass() {
  const indicator = useRef(null);
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    const bubble = indicator.current;
    const menu = bubble.parentElement;
    const links = [...menu.querySelectorAll("[data-glass-link]")];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let hovered = null;
    let current;
    let motion;

    function update(instant = false) {
      const target = hovered || links.find(link => link.matches(":focus-visible")) ||
        links.find(link => link.getAttribute("aria-current") === "page");
      if (target === current && !instant) return;
      current = target;
      motion?.kill();
      const position = target
        ? { x: target.offsetLeft, width: target.offsetWidth, opacity: 1 }
        : { opacity: 0 };

      if (instant || reduced.matches || !target || !bubble.offsetWidth) {
        gsap.set(bubble, { ...position, scaleX: 1, scaleY: 1 });
        return;
      }

      motion = gsap.timeline()
        .to(bubble, { ...position, duration: 0.46, ease: "power3.out" })
        .to(bubble, { scaleX: 1.075, scaleY: 0.94, duration: 0.13, ease: "sine.out" }, 0)
        .to(bubble, { scaleX: 1, scaleY: 1, duration: 0.42, ease: "back.out(1.65)" }, 0.13);
    }

    const point = event => {
      if (event.pointerType === "touch") return;
      const link = event.target.closest("[data-glass-link]");
      if (!link) return;
      hovered = link;
      update();
    };
    const clear = () => {
      hovered = null;
      update();
    };
    const resize = new ResizeObserver(() => update(true));
    links.forEach(link => resize.observe(link));
    menu.addEventListener("pointerover", point);
    menu.addEventListener("pointerleave", clear);
    menu.addEventListener("focusin", clear);
    menu.addEventListener("focusout", clear);
    update(true);
    return () => {
      motion?.kill();
      resize.disconnect();
      menu.removeEventListener("pointerover", point);
      menu.removeEventListener("pointerleave", clear);
      menu.removeEventListener("focusin", clear);
      menu.removeEventListener("focusout", clear);
    };
  }, [pathname]);

  return <li ref={indicator} className="nav-glass" aria-hidden="true" />;
}
