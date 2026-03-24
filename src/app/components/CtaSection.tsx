import React, { useState } from "react";

export function CtaSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState(false);

  const handleSubmit = () => {
    if (email.includes("@")) {
      setSubmitted(true);
    }
  };

  return (
    <section
      style={{
        padding: "40px 24px 80px",
        fontFamily: "'Inter', sans-serif",
        position: "relative",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          background: "rgba(13, 11, 32, 0.8)",
          border: "1px solid rgba(255,255,255,0.07)",
          borderRadius: "28px",
          padding: "clamp(48px, 8vw, 80px) clamp(24px, 5vw, 80px)",
          position: "relative",
          overflow: "hidden",
          textAlign: "center",
        }}
      >
        {/* Background gradient */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: "radial-gradient(ellipse at 50% 0%, rgba(99,102,241,0.12) 0%, transparent 60%)",
            pointerEvents: "none",
          }}
        />

        {/* Top scan line */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "1px",
            background: "linear-gradient(90deg, transparent, rgba(99,102,241,0.8), rgba(139,92,246,0.8), transparent)",
          }}
        />

        {/* Grid bg */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `
              linear-gradient(rgba(99,102,241,0.03) 1px, transparent 1px),
              linear-gradient(90deg, rgba(99,102,241,0.03) 1px, transparent 1px)
            `,
            backgroundSize: "48px 48px",
            pointerEvents: "none",
          }}
        />

        <div style={{ position: "relative", zIndex: 1 }}>
          {/* Badge */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              background: "rgba(139,92,246,0.12)",
              border: "1px solid rgba(139,92,246,0.25)",
              borderRadius: "100px",
              padding: "5px 14px",
              marginBottom: "28px",
            }}
          >
            <span
              style={{
                width: "6px",
                height: "6px",
                borderRadius: "50%",
                background: "#8b5cf6",
                boxShadow: "0 0 8px #8b5cf6",
                display: "inline-block",
              }}
            />
            <span style={{ fontSize: "12px", color: "rgba(255,255,255,0.5)", letterSpacing: "0.06em", fontWeight: 500 }}>
              ÚNETE AL CLUSTER
            </span>
          </div>

          {/* Headline */}
          <h2
            style={{
              fontSize: "clamp(36px, 6vw, 72px)",
              fontWeight: 800,
              color: "#fff",
              letterSpacing: "-0.035em",
              lineHeight: 1.08,
              margin: "0 0 20px",
            }}
          >
            Deja de observar.
            <br />
            <span
              style={{
                background: "linear-gradient(135deg, #8b5cf6 0%, #6366f1 50%, #2dd4bf 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Empieza a construir.
            </span>
          </h2>

          <p
            style={{
              fontSize: "18px",
              color: "rgba(255,255,255,0.4)",
              lineHeight: 1.6,
              maxWidth: "520px",
              margin: "0 auto 44px",
              letterSpacing: "-0.01em",
            }}
          >
            Únete a 847 builders en Guatemala que están re-definiendo lo que es posible desde aquí.
          </p>

          {/* Form */}
          {!submitted ? (
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "10px",
                justifyContent: "center",
                maxWidth: "480px",
                margin: "0 auto 20px",
              }}
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
                placeholder="tu@email.com"
                onFocus={() => setFocused(true)}
                onBlur={() => setFocused(false)}
                style={{
                  flex: "1",
                  minWidth: "200px",
                  background: "rgba(255,255,255,0.05)",
                  border: `1px solid ${focused ? "rgba(99,102,241,0.5)" : "rgba(255,255,255,0.1)"}`,
                  borderRadius: "12px",
                  padding: "14px 18px",
                  fontSize: "15px",
                  color: "#fff",
                  outline: "none",
                  fontFamily: "'Inter', sans-serif",
                  transition: "border-color 0.2s",
                  letterSpacing: "-0.01em",
                }}
              />
              <button
                onClick={handleSubmit}
                style={{
                  background: "#fff",
                  color: "#0a081c",
                  border: "none",
                  borderRadius: "12px",
                  padding: "14px 28px",
                  fontSize: "15px",
                  fontWeight: 700,
                  cursor: "pointer",
                  letterSpacing: "-0.01em",
                  transition: "all 0.2s",
                  fontFamily: "'Inter', sans-serif",
                  whiteSpace: "nowrap",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow = "0 8px 24px rgba(255,255,255,0.15)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              >
                Solicitar acceso →
              </button>
            </div>
          ) : (
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "12px",
                background: "rgba(45,212,191,0.1)",
                border: "1px solid rgba(45,212,191,0.25)",
                borderRadius: "16px",
                padding: "16px 28px",
                marginBottom: "20px",
              }}
            >
              <div
                style={{
                  width: "28px",
                  height: "28px",
                  borderRadius: "50%",
                  background: "rgba(45,212,191,0.2)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  flexShrink: 0,
                }}
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M2 7l4 4 6-6" stroke="#2dd4bf" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div>
                <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "15px", fontWeight: 600, color: "#fff" }}>
                  Solicitud enviada
                </div>
                <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", color: "rgba(45,212,191,0.7)" }}>
                  Bienvenido al cluster. Te contactaremos pronto.
                </div>
              </div>
            </div>
          )}

          <div style={{ fontSize: "13px", color: "rgba(255,255,255,0.2)", letterSpacing: "0.02em" }}>
            Sin spam · Comunidad abierta · Gratis para siempre
          </div>

          {/* Social proof avatars */}
          <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: "12px", marginTop: "36px" }}>
            <div style={{ display: "flex" }}>
              {["#6366f1", "#8b5cf6", "#2dd4bf", "#f43f5e", "#6366f1"].map((c, i) => (
                <div
                  key={i}
                  style={{
                    width: "32px",
                    height: "32px",
                    borderRadius: "50%",
                    background: `${c}25`,
                    border: `2px solid rgba(13,11,32,0.9)`,
                    outline: `1px solid ${c}40`,
                    marginLeft: i > 0 ? "-10px" : "0",
                    boxShadow: `0 0 8px ${c}20`,
                  }}
                />
              ))}
            </div>
            <span style={{ fontSize: "14px", color: "rgba(255,255,255,0.35)" }}>
              847+ builders ya están adentro
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
