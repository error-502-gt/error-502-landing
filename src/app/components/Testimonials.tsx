import React, { useState, useEffect, useRef } from "react";

const TESTIMONIALS = [
  {
    name: "Alejandro Vásquez",
    role: "Founder @ InfraGT",
    avatar: "AV",
    color: "#6366f1",
    text: "ERROR_502 no es solo una comunidad, es un sistema operativo para builders. Gracias a la red lancé mi startup en tiempo récord con el equipo correcto.",
  },
  {
    name: "María Rodríguez",
    role: "Product Designer",
    avatar: "MR",
    color: "#8b5cf6",
    text: "Encontré aquí los mejores colaboradores técnicos de Guatemala. La calidad de las personas y el nivel de las conversaciones es diferente. Es donde pasan las cosas.",
  },
  {
    name: "Juan Carlos Pérez",
    role: "ML Engineer",
    avatar: "JC",
    color: "#2dd4bf",
    text: "Los Build Nights cambiaron mi carrera. En 3 semanas tenía un producto real, usuarios reales y feedback real. Nada de tutoriales — pura ejecución.",
  },
  {
    name: "Paola López",
    role: "Mobile Dev",
    avatar: "PL",
    color: "#f43f5e",
    text: "La comunidad me ayudó a pasar de freelancer a tener mi propia empresa. El network aquí es increíblemente valioso y todos están dispuestos a colaborar.",
  },
  {
    name: "Kevin Solano",
    role: "DevOps @ TechGT",
    avatar: "KS",
    color: "#6366f1",
    text: "ERROR_502 entiende lo que significa construir tech desde Guatemala. No somos un mercado secundario — somos un hub emergente y esta comunidad lo sabe.",
  },
  {
    name: "Diana González",
    role: "Web3 Builder",
    avatar: "DG",
    color: "#8b5cf6",
    text: "Vine a un evento sin saber a qué venía. Salí con mi co-founder y la idea de mi primer protocolo DeFi. Así de poderosa es esta red.",
  },
];

function StarRating() {
  return (
    <div style={{ display: "flex", gap: "3px" }}>
      {[...Array(5)].map((_, i) => (
        <svg key={i} width="14" height="14" viewBox="0 0 14 14" fill="#fbbf24">
          <path d="M7 1l1.8 3.6L13 5.3l-3 2.9.7 4.1L7 10.4 3.3 12.3 4 8.2 1 5.3l4.2-.7L7 1z" />
        </svg>
      ))}
    </div>
  );
}

export function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval>>();

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setActiveIndex((i) => (i + 1) % TESTIMONIALS.length);
    }, 4000);
    return () => clearInterval(intervalRef.current);
  }, []);

  return (
    <section
      style={{
        padding: "40px 24px 80px",
        fontFamily: "'Inter', sans-serif",
        position: "relative",
      }}
    >
      {/* Background glow */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "60%",
          height: "60%",
          background: "radial-gradient(ellipse, rgba(99,102,241,0.07) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div style={{ maxWidth: "1100px", margin: "0 auto", position: "relative" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "60px" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              background: "rgba(45,212,191,0.1)",
              border: "1px solid rgba(45,212,191,0.2)",
              borderRadius: "100px",
              padding: "5px 14px",
              marginBottom: "20px",
            }}
          >
            <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#2dd4bf", boxShadow: "0 0 6px #2dd4bf" }} />
            <span style={{ fontSize: "12px", color: "rgba(255,255,255,0.5)", letterSpacing: "0.06em", fontWeight: 500 }}>
              LOS NODOS HABLAN
            </span>
          </div>
          <h2
            style={{
              fontSize: "clamp(28px, 4vw, 48px)",
              fontWeight: 800,
              color: "#fff",
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
              margin: "0 0 12px",
            }}
          >
            Ellos ya están adentro
          </h2>
          <p style={{ fontSize: "16px", color: "rgba(255,255,255,0.35)", maxWidth: "400px", margin: "0 auto" }}>
            Builders reales, resultados reales.
          </p>
        </div>

        {/* Testimonial cards grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "12px",
          }}
        >
          {TESTIMONIALS.map((t, i) => (
            <div
              key={t.name}
              style={{
                background: i === activeIndex ? "rgba(16, 14, 40, 0.95)" : "rgba(13, 11, 32, 0.6)",
                border: `1px solid ${i === activeIndex ? `${t.color}25` : "rgba(255,255,255,0.06)"}`,
                borderRadius: "16px",
                padding: "24px",
                transition: "all 0.4s ease",
                transform: i === activeIndex ? "translateY(-4px)" : "translateY(0)",
                boxShadow: i === activeIndex ? `0 16px 48px rgba(0,0,0,0.4), 0 0 0 1px ${t.color}12` : "none",
                cursor: "pointer",
                position: "relative",
                overflow: "hidden",
              }}
              onClick={() => {
                setActiveIndex(i);
                clearInterval(intervalRef.current);
              }}
            >
              {i === activeIndex && (
                <div
                  style={{
                    position: "absolute",
                    top: 0,
                    left: 0,
                    right: 0,
                    height: "1px",
                    background: `linear-gradient(90deg, transparent, ${t.color}80, transparent)`,
                  }}
                />
              )}

              {/* Quote */}
              <div style={{ fontSize: "24px", color: `${t.color}60`, marginBottom: "12px", lineHeight: 1, fontFamily: "Georgia, serif" }}>"</div>

              <p
                style={{
                  fontSize: "14px",
                  color: i === activeIndex ? "rgba(255,255,255,0.75)" : "rgba(255,255,255,0.35)",
                  lineHeight: 1.7,
                  marginBottom: "20px",
                  transition: "color 0.3s",
                }}
              >
                {t.text}
              </p>

              <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                <div
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "50%",
                    background: `${t.color}20`,
                    border: `1.5px solid ${t.color}50`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "11px",
                    fontWeight: 700,
                    color: t.color,
                    flexShrink: 0,
                  }}
                >
                  {t.avatar}
                </div>
                <div>
                  <div style={{ fontSize: "13px", fontWeight: 600, color: "#fff" }}>{t.name}</div>
                  <div style={{ fontSize: "12px", color: "rgba(255,255,255,0.35)" }}>{t.role}</div>
                </div>
                <div style={{ marginLeft: "auto" }}>
                  <StarRating />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Dots indicator */}
        <div style={{ display: "flex", justifyContent: "center", gap: "6px", marginTop: "32px" }}>
          {TESTIMONIALS.map((t, i) => (
            <button
              key={i}
              onClick={() => {
                setActiveIndex(i);
                clearInterval(intervalRef.current);
              }}
              style={{
                width: i === activeIndex ? "24px" : "6px",
                height: "6px",
                borderRadius: "100px",
                background: i === activeIndex ? "#6366f1" : "rgba(255,255,255,0.15)",
                border: "none",
                cursor: "pointer",
                transition: "all 0.3s",
                padding: 0,
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
