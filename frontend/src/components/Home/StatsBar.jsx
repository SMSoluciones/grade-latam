import React from "react";

const StatsBar = () => {
  return (
    <div className="section-shell relative z-10" data-aos="fade-up">
      <div className="stats-shell grid grid-cols-1 md:grid-cols-3 gap-6 rounded-2xl md:rounded-full px-4 md:px-10 py-6 md:py-3 mx-auto max-w-7xl items-center backdrop-blur-sm">
        <div className="flex flex-col items-center text-white">
          <span className="text-7xl md:text-6xl font-bold leading-none">+25</span>
          <div className="text-base md:text-sm mt-1 md:mt-3 font-semibold text-center text-white/82">
            años de
            <br />
            trayectoria
          </div>
        </div>
        <div className="flex flex-col items-center text-white">
          <span className="text-7xl md:text-6xl font-bold leading-none">+150</span>
          <div className="text-base md:text-sm mt-1 md:mt-3 font-semibold text-center text-white/82">
            profesionales
            <br />
            capacitados
          </div>
        </div>
        <div className="flex flex-col items-center text-white">
          <span className="text-7xl md:text-6xl font-bold leading-none">+80</span>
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
