import React, { Suspense, lazy } from "react";
import { Routes, Route } from "react-router-dom";
import { ClipLoader } from "react-spinners";

const Home = lazy(() => import("../components/Home/Home"));
const Daniel = lazy(() => import("../components/Daniel"));
const About = lazy(() => import("../components/About/About"));
const Events = lazy(() => import("../components/Events/Events"));
const Contact = lazy(() => import("../components/Contact/Contact"));
const Bibliography = lazy(() => import("../components/Bibliography/Bibliography"));

const AppRoutes = () => {
  return (
    <Suspense
      fallback={
        <div className="min-h-[40vh] flex items-center justify-center" aria-label="Cargando contenido">
          <ClipLoader color="#39669b" size={46} speedMultiplier={0.9} />
        </div>
      }
    >
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/daniel" element={<Daniel />} />
        <Route path="/about" element={<About />} />
        <Route path="/events" element={<Events />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/bibliografia" element={<Bibliography />} />
      </Routes>
    </Suspense>
  );
};

export default AppRoutes;
