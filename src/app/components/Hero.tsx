import React, { useEffect, useState } from "react";

const WORDS = ["Builders", "Makers", "Founders", "Hackers", "Dreamers"];

function useTypewriter(words: string[], speed = 80, pause = 1800) {
  const [wordIndex, setWordIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    const word = words[wordIndex % words.length];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && charIndex <= word.length) {
      timeout = setTimeout(() => {
        setDisplayed(word.slice(0, charIndex));
        if (charIndex === word.length) {
          setTimeout(() => setDeleting(true), pause);
        } else {
          setCharIndex((c) => c + 1);
        }
      }, speed);
    } else if (deleting && charIndex >= 0) {
      timeout = setTimeout(() => {
        setDisplayed(word.slice(0, charIndex));
        if (charIndex === 0) {
          setDeleting(false);
          setWordIndex((i) => (i + 1) % words.length);
        } else {
          setCharIndex((c) => c - 1);
        }
      }, speed / 2);
    }

    return () => clearTimeout(timeout);
  }, [charIndex, deleting, wordIndex, words, speed, pause]);

  return displayed;
}

function DashboardPreview() {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setTick((v) => v + 1), 2000);
    return () => clearInterval(t);
  }, []);

  const nodes = [
    { x: "12%", y: "20%", label: "AV", color: "#6366f1", status: "online" },
    { x: "35%", y: "10%", label: "MR", color: "#8b5cf6", status: "online" },
    { x: "65%", y: "15%", label: "JC", color: "#2dd4bf", status: "online" },
    { x: "82%", y: "28%", label: "PL", color: "#f43f5e", status: "busy" },
    { x: "20%", y: "55%", label: "KS", color: "#6366f1", status: "online" },
    { x: "50%", y: "50%", label: "DG", color: "#8b5cf6", status: "online" },
    { x: "78%", y: "60%", label: "RT", color: "#2dd4bf", status: "online" },
    { x: "40%", y: "78%", label: "FM", color: "#6366f1", status: "away" },
    { x: "70%", y: "82%", label: "SA", color: "#8b5cf6", status: "online" },
  ];

  const connections = [
    [0, 1], [1, 2], [2, 3], [1, 4], [1, 5], [5, 6], [5, 7], [6, 8], [4, 7],
  ];

  return (
    <div
      style={{
        width: "100%",
        maxWidth: "860px",
        margin: "0 auto",
        position: "relative",
      }}
    >
      {/* Outer glow */}
      <div
        style={{
          position: "absolute",
          inset: "-40px",
          background: "radial-gradient(ellipse at 50% 60%, rgba(99,102,241,0.15) 0%, transparent 65%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* Main dashboard card */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          background: "rgba(13, 11, 32, 0.9)",
          border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: "20px",
          overflow: "hidden",
          boxShadow: "0 32px 80px rgba(0,0,0,0.6), 0 0 0 1px rgba(255,255,255,0.04)",
        }}
      >
        {/* Window chrome */}
        <div
          style={{
            padding: "12px 20px",
            borderBottom: "1px solid rgba(255,255,255,0.05)",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            background: "rgba(255,255,255,0.02)",
          }}
        >
          {["#f43f5e", "#fbbf24", "#2dd4bf"].map((c, i) => (
            <div key={i} style={{ width: "10px", height: "10px", borderRadius: "50%", background: c, opacity: 0.7 }} />
          ))}
          <div
            style={{
              flex: 1,
              margin: "0 16px",
              background: "rgba(255,255,255,0.04)",
              borderRadius: "6px",
              height: "24px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", color: "rgba(255,255,255,0.2)", letterSpacing: "0.04em" }}>
              error502.gt/cluster
            </span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#2dd4bf", boxShadow: "0 0 6px #2dd4bf" }} />
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "9px", color: "#2dd4bf", letterSpacing: "0.08em" }}>LIVE</span>
          </div>
        </div>

        {/* Dashboard body */}
        <div style={{ padding: "0", display: "flex", height: "360px" }}>
          {/* Left sidebar */}
          <div
            style={{
              width: "200px",
              borderRight: "1px solid rgba(255,255,255,0.05)",
              padding: "20px 16px",
              display: "flex",
              flexDirection: "column",
              gap: "4px",
              flexShrink: 0,
            }}
          >
            <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "10px", fontWeight: 600, color: "rgba(255,255,255,0.2)", letterSpacing: "0.1em", marginBottom: "8px" }}>
              WORKSPACE
            </div>
            {["Red de Nodos", "Proyectos Live", "Próximos Eventos", "Recursos", "Comunidad"].map((item, i) => (
              <div
                key={item}
                style={{
                  padding: "8px 10px",
                  borderRadius: "8px",
                  background: i === 0 ? "rgba(99,102,241,0.15)" : "transparent",
                  border: i === 0 ? "1px solid rgba(99,102,241,0.2)" : "1px solid transparent",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  cursor: "pointer",
                }}
              >
                <div style={{
                  width: "6px", height: "6px", borderRadius: "50%",
                  background: i === 0 ? "#6366f1" : "rgba(255,255,255,0.15)",
                }} />
                <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "12px", color: i === 0 ? "#fff" : "rgba(255,255,255,0.35)", fontWeight: i === 0 ? 500 : 400 }}>
                  {item}
                </span>
              </div>
            ))}

            <div style={{ flex: 1 }} />

            <div style={{ padding: "12px", borderRadius: "10px", background: "rgba(139,92,246,0.08)", border: "1px solid rgba(139,92,246,0.15)" }}>
              <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", color: "#8b5cf6", fontWeight: 600, marginBottom: "4px" }}>Nodos activos</div>
              <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "22px", fontWeight: 800, color: "#fff", letterSpacing: "-0.02em" }}>847</div>
              <div style={{ fontSize: "10px", color: "rgba(45,212,191,0.8)", fontFamily: "'Inter', sans-serif", marginTop: "2px" }}>↑ +23 esta semana</div>
            </div>
          </div>

          {/* Main area - network visualization */}
          <div style={{ flex: 1, position: "relative", overflow: "hidden" }}>
            {/* Grid background */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                backgroundImage: `
                  linear-gradient(rgba(99,102,241,0.04) 1px, transparent 1px),
                  linear-gradient(90deg, rgba(99,102,241,0.04) 1px, transparent 1px)
                `,
                backgroundSize: "40px 40px",
              }}
            />

            <svg
              style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }}
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
            >
              {connections.map(([a, b], i) => {
                const nodeA = nodes[a];
                const nodeB = nodes[b];
                return (
                  <line
                    key={i}
                    x1={nodeA.x}
                    y1={nodeA.y}
                    x2={nodeB.x}
                    y2={nodeB.y}
                    stroke="rgba(99,102,241,0.2)"
                    strokeWidth="0.3"
                    strokeDasharray="1 1"
                  />
                );
              })}
            </svg>

            {/* Nodes */}
            {nodes.map((node, i) => (
              <div
                key={i}
                style={{
                  position: "absolute",
                  left: node.x,
                  top: node.y,
                  transform: "translate(-50%, -50%)",
                }}
              >
                <div
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "50%",
                    background: `${node.color}20`,
                    border: `1.5px solid ${node.color}60`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "'Inter', sans-serif",
                    fontSize: "11px",
                    fontWeight: 700,
                    color: node.color,
                    boxShadow: `0 0 12px ${node.color}25`,
                    position: "relative",
                  }}
                >
                  {node.label}
                  <div
                    style={{
                      position: "absolute",
                      bottom: "0",
                      right: "0",
                      width: "9px",
                      height: "9px",
                      borderRadius: "50%",
                      background: node.status === "online" ? "#2dd4bf" : node.status === "busy" ? "#f43f5e" : "#fbbf24",
                      border: "1.5px solid rgba(13,11,32,0.9)",
                      boxShadow: `0 0 6px ${node.status === "online" ? "#2dd4bf" : node.status === "busy" ? "#f43f5e" : "#fbbf24"}`,
                    }}
                  />
                </div>
              </div>
            ))}

            {/* Center activity card */}
            <div
              style={{
                position: "absolute",
                bottom: "16px",
                right: "16px",
                background: "rgba(13,11,32,0.9)",
                border: "1px solid rgba(255,255,255,0.07)",
                borderRadius: "12px",
                padding: "12px 14px",
                minWidth: "160px",
              }}
            >
              <div style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", color: "rgba(255,255,255,0.4)", marginBottom: "8px" }}>Actividad reciente</div>
              {[
                { user: "JC", action: "pushed commit", time: "2m" },
                { user: "MR", action: "joined call", time: "5m" },
                { user: "AV", action: "review ready", time: "12m" },
              ].map((a, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
                  <div style={{ width: "20px", height: "20px", borderRadius: "50%", background: nodes.find(n => n.label === a.user)?.color + "25", border: `1px solid ${nodes.find(n => n.label === a.user)?.color}50`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "8px", fontWeight: 700, color: nodes.find(n => n.label === a.user)?.color, fontFamily: "'Inter', sans-serif", flexShrink: 0 }}>
                    {a.user}
                  </div>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "11px", color: "rgba(255,255,255,0.5)" }}>{a.action}</span>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: "10px", color: "rgba(255,255,255,0.2)", marginLeft: "auto" }}>{a.time}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom reflection */}
      <div
        style={{
          position: "absolute",
          bottom: "-60px",
          left: "10%",
          right: "10%",
          height: "60px",
          background: "linear-gradient(to bottom, rgba(99,102,241,0.08), transparent)",
          filter: "blur(12px)",
          borderRadius: "50%",
          zIndex: 0,
        }}
      />
    </div>
  );
}

export function Hero() {
  const word = useTypewriter(WORDS);

  return (
    <section
      style={{
        paddingTop: "140px",
        paddingBottom: "80px",
        paddingLeft: "24px",
        paddingRight: "24px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        fontFamily: "'Inter', sans-serif",
        position: "relative",
      }}
    >
      {/* Badge pill */}
      <div
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "8px",
          background: "rgba(99,102,241,0.12)",
          border: "1px solid rgba(99,102,241,0.25)",
          borderRadius: "100px",
          padding: "6px 14px 6px 8px",
          marginBottom: "32px",
        }}
      >
        <span
          style={{
            background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
            borderRadius: "100px",
            padding: "2px 8px",
            fontSize: "11px",
            fontWeight: 700,
            color: "#fff",
            letterSpacing: "0.04em",
          }}
        >
          ERROR_502
        </span>
        <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.8)", letterSpacing: "0.01em" }}>
          Donde el sistema falla, el talento florece
        </span>
      </div>

      {/* Headline */}
      <h1
        style={{
          fontSize: "clamp(42px, 7vw, 84px)",
          fontWeight: 800,
          color: "#fff",
          textAlign: "center",
          lineHeight: 1.08,
          letterSpacing: "-0.035em",
          maxWidth: "820px",
          margin: "0 0 24px",
        }}
      >
        La comunidad para
        <br />
        <span
          style={{
            background: "linear-gradient(135deg, #8b5cf6 0%, #6366f1 50%, #2dd4bf 100%)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          {word}
          <span
            style={{
              display: "inline-block",
              width: "3px",
              height: "0.8em",
              background: "#6366f1",
              marginLeft: "4px",
              verticalAlign: "middle",
              borderRadius: "2px",
              animation: "blink 1s step-end infinite",
            }}
          />
        </span>
        <br />
        de Guatemala
      </h1>

      {/* Subtitle */}
      <p
        style={{
          fontSize: "clamp(16px, 2vw, 20px)",
          color: "rgba(255,255,255,0.6)",
          textAlign: "center",
          lineHeight: 1.65,
          maxWidth: "680px",
          margin: "0 0 44px",
          letterSpacing: "-0.01em",
        }}
      >
        El puente entre el talento de Guatemala y las oportunidades del futuro está roto. No estamos aquí para arreglar su código; estamos aquí para crear uno nuevo desde cero.
      </p>

      {/* CTAs */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "12px", justifyContent: "center", marginBottom: "80px" }}>
        <button
          style={{
            background: "#fff",
            color: "#0a081c",
            border: "none",
            borderRadius: "12px",
            padding: "14px 28px",
            fontSize: "15px",
            fontWeight: 600,
            cursor: "pointer",
            letterSpacing: "-0.01em",
            transition: "all 0.2s",
            boxShadow: "0 0 0 1px rgba(255,255,255,0.1)",
          }}
          onMouseEnter={(e) => { e.currentTarget.style.transform = "translateY(-2px)"; e.currentTarget.style.boxShadow = "0 8px 24px rgba(255,255,255,0.12)"; }}
          onMouseLeave={(e) => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 0 0 1px rgba(255,255,255,0.1)"; }}
        >
          Empezar gratis →
        </button>
        <button
          style={{
            background: "rgba(255,255,255,0.05)",
            color: "rgba(255,255,255,0.7)",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: "12px",
            padding: "14px 28px",
            fontSize: "15px",
            fontWeight: 500,
            cursor: "pointer",
            letterSpacing: "-0.01em",
            transition: "all 0.2s",
          }}
          onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.08)"; e.currentTarget.style.color = "#fff"; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.05)"; e.currentTarget.style.color = "rgba(255,255,255,0.7)"; }}
        >
          Ver manifiesto
        </button>
      </div>

      {/* Dashboard preview */}
      <DashboardPreview />
    </section>
  );
}
