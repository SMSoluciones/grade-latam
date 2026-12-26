import { useLayoutEffect, useRef } from "react";

export default function Reveal({ children, delay = 0, className }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const element = ref.current;
    if (!element.animate || !window.IntersectionObserver ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const animation = element.animate([
      { opacity: 0, transform: "translateY(22px)" },
      { opacity: 1, transform: "translateY(0)" },
    ], { duration: 810, easing: "cubic-bezier(.32,0,.16,1)", delay, fill: "backwards" });
    animation.pause();
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      animation.play();
    });
    observer.observe(element);
    const show = () => animation.finish();
    element.addEventListener("focusin", show);
    return () => {
      observer.disconnect();
      animation.cancel();
      element.removeEventListener("focusin", show);
    };
  }, [delay]);
  return <div ref={ref} className={className}>{children}</div>;
}
