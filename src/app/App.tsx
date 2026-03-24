import React from "react";
import { NavBar } from "./components/NavBar";
import { Hero } from "./components/Hero";
import { MetricsBar } from "./components/MetricsBar";
import { FeaturesSection } from "./components/FeaturesSection";
import { Testimonials } from "./components/Testimonials";
import { CtaSection } from "./components/CtaSection";
import { Footer } from "./components/Footer";

function Background() {
  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        pointerEvents: "none",
        zIndex: 0,
        overflow: "hidden",
      }}
    >
      {/* Main purple orb - top center */}
      <div
        style={{
          position: "absolute",
          top: "-30%",
          left: "50%",
          transform: "translateX(-50%)",
          width: "80vw",
          height: "80vh",
          background:
            "radial-gradient(ellipse at center, rgba(99,102,241,0.14) 0%, rgba(139,92,246,0.08) 35%, transparent 65%)",
          filter: "blur(1px)",
        }}
      />
      {/* Left glow */}
      <div
        style={{
          position: "absolute",
          top: "20%",
          left: "-20%",
          width: "55vw",
          height: "55vh",
          background:
            "radial-gradient(ellipse at center, rgba(139,92,246,0.07) 0%, transparent 65%)",
          filter: "blur(40px)",
        }}
      />
      {/* Right glow */}
      <div
        style={{
          position: "absolute",
          top: "10%",
          right: "-15%",
          width: "50vw",
          height: "60vh",
          background:
            "radial-gradient(ellipse at center, rgba(99,102,241,0.06) 0%, transparent 65%)",
          filter: "blur(40px)",
        }}
      />
      {/* Bottom cyan */}
      <div
        style={{
          position: "absolute",
          bottom: "5%",
          left: "30%",
          width: "40vw",
          height: "40vh",
          background:
            "radial-gradient(ellipse at center, rgba(45,212,191,0.05) 0%, transparent 65%)",
          filter: "blur(60px)",
        }}
      />
      {/* Subtle grid overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(99,102,241,0.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(99,102,241,0.025) 1px, transparent 1px)
          `,
          backgroundSize: "72px 72px",
          maskImage:
            "radial-gradient(ellipse at 50% 0%, rgba(0,0,0,0.6) 0%, transparent 70%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at 50% 0%, rgba(0,0,0,0.6) 0%, transparent 70%)",
        }}
      />
    </div>
  );
}

export default function App() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#030014",
        fontFamily: "'Inter', sans-serif",
        position: "relative",
        overflowX: "hidden",
      }}
    >
      <Background />

      <div style={{ position: "relative", zIndex: 10 }}>
        <NavBar />
        <Hero />
        <MetricsBar />
        <FeaturesSection />
        <Testimonials />
        <CtaSection />
        <Footer />
      </div>

      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        * { box-sizing: border-box; }
        ::placeholder { color: rgba(156,163,175,0.35); }
        ::-webkit-scrollbar { width: 5px; background: #030014; }
        ::-webkit-scrollbar-thumb { background: rgba(99,102,241,0.3); border-radius: 3px; }
      `}</style>
    </div>
  );
}
