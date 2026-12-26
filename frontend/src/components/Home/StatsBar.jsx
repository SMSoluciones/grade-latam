import { useEffect, useRef } from "react";
import { gsap } from "gsap";

function Counter({ target, delay }) {
  const digits = useRef(null);

  useEffect(() => {
    const element = digits.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        !("IntersectionObserver" in window)) {
      element.textContent = target;
      return;
    }

    let tween;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.5) return;
      observer.disconnect();
      tween = gsap.to(element, {
        textContent: target,
        snap: { textContent: 1 },
        duration: 1.5,
        delay,
        ease: "power2.out",
      });
    }, { threshold: 0.5 });
    observer.observe(element);

    return () => {
      observer.disconnect();
      tween?.kill();
    };
  }, [target, delay]);

  return (
    <span className="text-7xl md:text-6xl font-bold leading-none tabular-nums">
      <span aria-hidden="true">+<span ref={digits}>0</span></span>
      <span className="sr-only">+{target}</span>
    </span>
  );
}

const StatsBar = () => {
  return (
    <div className="section-shell relative z-10" data-aos="fade-up">
      <div className="stats-shell grid grid-cols-1 md:grid-cols-3 gap-6 rounded-2xl md:rounded-full px-4 md:px-10 py-6 md:py-3 mx-auto max-w-7xl items-center backdrop-blur-sm">
        <div className="flex flex-col items-center text-white">
          <Counter target={25} delay={0.0} />
          <div className="text-base md:text-sm mt-1 md:mt-3 font-semibold text-center text-white/82">
            años de
            <br />
            trayectoria
          </div>
        </div>
        <div className="flex flex-col items-center text-white">
          <Counter target={150} delay={0.1} />
          <div className="text-base md:text-sm mt-1 md:mt-3 font-semibold text-center text-white/82">
            profesionales
            <br />
            capacitados
          </div>
        </div>
        <div className="flex flex-col items-center text-white">
          <Counter target={80} delay={0.2} />
          <div className="text-base md:text-sm mt-1 md:mt-3 font-semibold text-center text-white/82">
            artículos
            <br />
            presentados
          </div>
        </div>
      </div>
    </div>
  );
};

export default StatsBar;
