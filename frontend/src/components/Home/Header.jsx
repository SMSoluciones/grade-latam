import React from "react";
import AnimatedBlurBackground from "../../utils/AnimatedBlurBackground";
import useHeroScroll from "./useHeroScroll";

const HeartThree = React.lazy(() => import("./HeartThree"));
const desktop = window.matchMedia("(min-width: 48rem)");
const subscribe = (notify) => {
  desktop.addEventListener("change", notify);
  return () => desktop.removeEventListener("change", notify);
};

const Header = () => {
  const showScene = React.useSyncExternalStore(subscribe, () => desktop.matches);
  const { wrapper, progress } = useHeroScroll(showScene);
  return (
    <div ref={wrapper} className="organ-journey">
      <header className="relative w-full overflow-hidden pt-28 pb-8 md:pt-44 md:pb-12 lg:flex lg:items-center lg:min-h-[min(100svh,72rem)] lg:pb-24">
        <AnimatedBlurBackground />

        <div className="section-shell grid grid-cols-1 lg:grid-cols-2 items-center gap-6 lg:gap-10">
          <div
            className="organ-copy min-w-0 text-center lg:text-left xl:pl-[clamp(0rem,calc(25vw-21rem),6.6rem)]"
          >
            <p className="inline-block mt-2 md:mt-0 mb-5 px-4 py-1 rounded-full bg-primary-light text-primary text-sm font-semibold tracking-wide">
              Ciencia aplicada para la practica clinica
            </p>
            <h1 className="headline-xl text-balance text-primary mb-4">
              Acercamos la ciencia a la práctica clínica cotidiana
            </h1>
            <h2 className="mt-3 text-lg md:text-2xl text-muted max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Bienvenidos a <span className="italic">Grade Latam</span>, un grupo
              de opinión médica y actualización científica.
            </h2>
            <a
              href="https://www.gradelatam.com.ar/login"
              target="_blank"
              rel="noreferrer"
              className="cta-primary mt-8"
              data-aos="fade-up"
              data-aos-delay="220"
            >
              Ingresar a la plataforma
            </a>
          </div>

          <div
            className="organ-scene hidden md:block w-full aspect-square max-h-[360px] lg:max-h-[clamp(28rem,74svh,52rem)] min-w-0 max-w-[32rem] lg:max-w-none justify-self-center"
          >
            {showScene && (
              <React.Suspense fallback={null}>
                <HeartThree progress={progress} />
              </React.Suspense>
            )}
          </div>
        </div>
      </header>
    </div>
  );
};

export default Header;
