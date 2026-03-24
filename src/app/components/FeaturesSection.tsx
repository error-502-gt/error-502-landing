import React, { useState } from "react";

const FEATURES = [
  {
    id: "red",
    size: "large",
    label: "RED DE NODOS",
    title: "Conecta con los builders correctos",
    description:
      "Un directorio vivo de talento guatemalteco en tecnología. Encuentra colaboradores, co-founders y mentores que están en el mismo nivel que tú.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="5" r="2.5" stroke="#6366f1" strokeWidth="1.5"/>
        <circle cx="4" cy="19" r="2.5" stroke="#6366f1" strokeWidth="1.5" strokeOpacity="0.6"/>
        <circle cx="20" cy="19" r="2.5" stroke="#6366f1" strokeWidth="1.5" strokeOpacity="0.6"/>
        <path d="M12 7.5L4 16.5M12 7.5L20 16.5M4 16.5H20" stroke="#6366f1" strokeWidth="1" strokeOpacity="0.3"/>
      </svg>
    ),
    accent: "#6366f1",
    visual: (
      <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "20px" }}>
        {[
          { label: "AV", color: "#6366f1", role: "Backend" },
          { label: "MR", color: "#8b5cf6", role: "Design" },
          { label: "JC", color: "#2dd4bf", role: "AI/ML" },
          { label: "PL", color: "#f43f5e", role: "Mobile" },
          { label: "KS", color: "#6366f1", role: "DevOps" },
          { label: "DG", color: "#8b5cf6", role: "Frontend" },
        ].map((m) => (
          <div
            key={m.label}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: "100px",
              padding: "6px 12px 6px 6px",
            }}
          >
            <div
              style={{
                width: "24px",
                height: "24px",
                borderRadius: "50%",
                background: `${m.color}20`,
                border: `1px solid ${m.color}50`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "9px",
                fontWeight: 700,
                color: m.color,
                fontFamily: "'Inter', sans-serif",
                flexShrink: 0,
              }}
            >
              {m.label}
            </div>
            <span style={{ fontSize: "12px", color: "rgba(255,255,255,0.5)", fontFamily: "'Inter', sans-serif" }}>
              {m.role}
            </span>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "proyectos",
    size: "small",
    label: "PROYECTOS",
    title: "Del idea al deploy",
    description: "Lanza proyectos reales con tu equipo. Sin burocracia, con ejecución.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="3" width="18" height="18" rx="4" stroke="#8b5cf6" strokeWidth="1.5"/>
        <path d="M8 12l3 3 5-5" stroke="#8b5cf6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    accent: "#8b5cf6",
    visual: (
      <div style={{ marginTop: "20px", display: "flex", flexDirection: "column", gap: "6px" }}>
        {[
          { name: "infra-gt", status: "LIVE", color: "#2dd4bf" },
          { name: "market-gt", status: "LIVE", color: "#2dd4bf" },
          { name: "edu-flow", status: "BETA", color: "#8b5cf6" },
          { name: "pay-link", status: "DEV", color: "#6366f1" },
        ].map((p) => (
          <div
            key={p.name}
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "8px 12px",
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.05)",
              borderRadius: "8px",
            }}
          >
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", color: "rgba(255,255,255,0.6)" }}>
              {p.name}
            </span>
            <span
              style={{
                fontFamily: "'JetBrains Mono', monospace",
                fontSize: "9px",
                color: p.color,
                letterSpacing: "0.08em",
                background: `${p.color}15`,
                padding: "2px 6px",
                borderRadius: "4px",
                border: `1px solid ${p.color}30`,
              }}
            >
              {p.status}
            </span>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: "eventos",
    size: "small",
    label: "EVENTOS",
    title: "Nos reunimos de verdad",
    description: "Build nights, hackathons y summits. Espacios donde las ideas se vuelven reales.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <rect x="3" y="5" width="18" height="16" rx="3" stroke="#2dd4bf" strokeWidth="1.5"/>
        <path d="M3 10h18" stroke="#2dd4bf" strokeWidth="1.5"/>
        <path d="M8 3v4M16 3v4" stroke="#2dd4bf" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    accent: "#2dd4bf",
    visual: (
      <div style={{ marginTop: "20px" }}>
        <div
          style={{
            background: "rgba(45,212,191,0.08)",
            border: "1px solid rgba(45,212,191,0.15)",
            borderRadius: "12px",
            padding: "16px",
          }}
        >
          <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", fontWeight: 600, color: "#fff", marginBottom: "4px" }}>
            Build Night #12
          </div>
          <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: "rgba(255,255,255,0.4)", marginBottom: "12px" }}>
            15 de Marzo · Ciudad de Guatemala
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <div style={{ display: "flex", gap: "-4px" }}>
              {["#6366f1", "#8b5cf6", "#2dd4bf", "#f43f5e"].map((c, i) => (
                <div
                  key={i}
                  style={{
                    width: "24px",
                    height: "24px",
                    borderRadius: "50%",
                    background: `${c}30`,
                    border: `1.5px solid ${c}60`,
                    marginLeft: i > 0 ? "-6px" : "0",
                  }}
                />
              ))}
            </div>
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", color: "#2dd4bf", letterSpacing: "0.06em" }}>
              47 confirmados
            </span>
          </div>
        </div>
      </div>
    ),
  },
  {
    id: "aprendizaje",
    size: "wide",
    label: "APRENDIZAJE",
    title: "Conocimiento que se multiplica",
    description:
      "Workshops técnicos, charlas de industria y recursos compartidos por los mejores builders del ecosistema. Todo abierto, todo práctico.",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
        <path d="M12 3L2 8l10 5 10-5-10-5z" stroke="#f43f5e" strokeWidth="1.5" strokeLinejoin="round"/>
        <path d="M2 16l10 5 10-5" stroke="#f43f5e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.6"/>
        <path d="M2 12l10 5 10-5" stroke="#f43f5e" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.3"/>
      </svg>
    ),
    accent: "#f43f5e",
    visual: (
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", marginTop: "20px" }}>
        {[
          { topic: "AI & LLMs", count: "12 recursos", color: "#8b5cf6" },
          { topic: "Web3 Dev", count: "8 recursos", color: "#6366f1" },
          { topic: "Startups GT", count: "15 recursos", color: "#2dd4bf" },
          { topic: "DevOps", count: "10 recursos", color: "#f43f5e" },
        ].map((t) => (
          <div
            key={t.topic}
            style={{
              padding: "12px",
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.06)",
              borderRadius: "10px",
            }}
          >
            <div
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                background: t.color,
                boxShadow: `0 0 8px ${t.color}`,
                marginBottom: "8px",
              }}
            />
            <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "13px", fontWeight: 600, color: "#fff", marginBottom: "2px" }}>
              {t.topic}
            </div>
            <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", color: "rgba(255,255,255,0.35)" }}>
              {t.count}
            </div>
          </div>
        ))}
      </div>
    ),
  },
];

function FeatureCard({ feature }: { feature: typeof FEATURES[0] }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      style={{
        background: hovered ? "rgba(16, 14, 38, 0.9)" : "rgba(13, 11, 32, 0.7)",
        border: `1px solid ${hovered ? `${feature.accent}20` : "rgba(255,255,255,0.07)"}`,
        borderRadius: "20px",
        padding: "28px",
        position: "relative",
        overflow: "hidden",
        transition: "all 0.3s ease",
        transform: hovered ? "translateY(-3px)" : "translateY(0)",
        boxShadow: hovered
          ? `0 20px 60px rgba(0,0,0,0.4), 0 0 0 1px ${feature.accent}15`
          : "0 4px 24px rgba(0,0,0,0.2)",
        cursor: "default",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Top scan line */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "1px",
          background: hovered
            ? `linear-gradient(90deg, transparent, ${feature.accent}80, transparent)`
            : `linear-gradient(90deg, transparent, ${feature.accent}30, transparent)`,
          transition: "all 0.3s",
        }}
      />

      {/* Glow */}
      {hovered && (
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: `radial-gradient(ellipse at top, ${feature.accent}06 0%, transparent 60%)`,
            pointerEvents: "none",
          }}
        />
      )}

      {/* Icon */}
      <div
        style={{
          width: "44px",
          height: "44px",
          borderRadius: "12px",
          background: `${feature.accent}12`,
          border: `1px solid ${feature.accent}25`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: "20px",
          boxShadow: hovered ? `0 0 16px ${feature.accent}20` : "none",
          transition: "box-shadow 0.3s",
        }}
      >
        {feature.icon}
      </div>

      {/* Label */}
      <div
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: "10px",
          fontWeight: 600,
          color: feature.accent,
          letterSpacing: "0.1em",
          marginBottom: "8px",
          opacity: 0.8,
        }}
      >
        {feature.label}
      </div>

      {/* Title */}
      <h3
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: "18px",
          fontWeight: 700,
          color: "#fff",
          letterSpacing: "-0.02em",
          lineHeight: 1.3,
          marginBottom: "10px",
        }}
      >
        {feature.title}
      </h3>

      {/* Description */}
      <p
        style={{
          fontFamily: "'Inter', sans-serif",
          fontSize: "14px",
          color: "rgba(255,255,255,0.4)",
          lineHeight: 1.65,
        }}
      >
        {feature.description}
      </p>

      {/* Visual */}
      {feature.visual}
    </div>
  );
}

export function FeaturesSection() {
  return (
    <section
      style={{
        padding: "40px 24px 80px",
        fontFamily: "'Inter', sans-serif",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "60px" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              background: "rgba(99,102,241,0.1)",
              border: "1px solid rgba(99,102,241,0.2)",
              borderRadius: "100px",
              padding: "5px 14px",
              marginBottom: "20px",
            }}
          >
            <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#6366f1", boxShadow: "0 0 6px #6366f1" }} />
            <span style={{ fontSize: "12px", color: "rgba(255,255,255,0.5)", letterSpacing: "0.06em", fontWeight: 500 }}>
              PILARES DEL SISTEMA
            </span>
          </div>
          <h2
            style={{
              fontSize: "clamp(32px, 4.5vw, 52px)",
              fontWeight: 800,
              color: "#fff",
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
              margin: "0 0 16px",
            }}
          >
            Todo lo que necesitas
            <br />
            <span
              style={{
                background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 60%, #2dd4bf 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              en un solo cluster
            </span>
          </h2>
          <p style={{ fontSize: "17px", color: "rgba(255,255,255,0.35)", maxWidth: "480px", margin: "0 auto", lineHeight: 1.6 }}>
            Herramientas, comunidad y recursos para llevarte del 0 al 1 más rápido.
          </p>
        </div>

        {/* Bento grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(12, 1fr)", gap: "12px" }}>
          <div
            className="col-span-12 md:col-span-6"
            style={{ gridColumn: typeof window !== "undefined" && window.innerWidth >= 768 ? "span 6" : "span 12" }}
          >
            <FeatureCard feature={FEATURES[0]} />
          </div>
          <div
            className="col-span-12 md:col-span-6"
            style={{ gridColumn: typeof window !== "undefined" && window.innerWidth >= 768 ? "span 6" : "span 12" }}
          >
            <FeatureCard feature={FEATURES[1]} />
          </div>
          <div
            className="col-span-12 md:col-span-5"
            style={{ gridColumn: typeof window !== "undefined" && window.innerWidth >= 768 ? "span 5" : "span 12" }}
          >
            <FeatureCard feature={FEATURES[2]} />
          </div>
          <div
            className="col-span-12 md:col-span-7"
            style={{ gridColumn: typeof window !== "undefined" && window.innerWidth >= 768 ? "span 7" : "span 12" }}
          >
            <FeatureCard feature={FEATURES[3]} />
          </div>
        </div>
      </div>
    </section>
  );
}
