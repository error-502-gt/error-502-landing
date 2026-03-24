import React, { useEffect, useState } from "react";

const TERMINAL_LINES = [
  ">> Initializing ERROR_502 protocol...",
  ">> GATEWAY_STATUS: UNREACHABLE",
  ">> Scanning talent nodes in Guatemala...",
  ">> 847 developers found. Connecting...",
  ">> CONNECTION_TIMEOUT — retrying...",
  ">> SYSTEM_STABLE: FALSE",
  ">> Forcing entry via community bridge...",
  ">> NODE_01: ACTIVE // NODE_02: STANDBY",
];

export function HeroCard() {
  const [typedIndex, setTypedIndex] = useState(0);
  const [displayedLines, setDisplayedLines] = useState<string[]>([]);
  const [currentChar, setCurrentChar] = useState(0);
  const [pulse, setPulse] = useState(true);

  useEffect(() => {
    if (typedIndex >= TERMINAL_LINES.length) return;
    const line = TERMINAL_LINES[typedIndex];
    if (currentChar <= line.length) {
      const t = setTimeout(() => {
        if (currentChar === line.length) {
          setDisplayedLines((prev) => [...prev, line]);
          setTypedIndex((i) => i + 1);
          setCurrentChar(0);
        } else {
          setCurrentChar((c) => c + 1);
        }
      }, currentChar === 0 ? 400 : 28);
      return () => clearTimeout(t);
    }
  }, [typedIndex, currentChar]);

  useEffect(() => {
    const t = setInterval(() => setPulse((p) => !p), 800);
    return () => clearInterval(t);
  }, []);

  const currentTyping =
    typedIndex < TERMINAL_LINES.length
      ? TERMINAL_LINES[typedIndex].substring(0, currentChar)
      : "";

  return (
    <div className="w-full px-4 mt-4">
      <div
        className="w-full max-w-7xl mx-auto relative overflow-hidden"
        style={{
          background: "rgba(15, 23, 42, 0.45)",
          backdropFilter: "blur(32px)",
          WebkitBackdropFilter: "blur(32px)",
          border: "0.5px solid rgba(255,255,255,0.08)",
          borderRadius: "24px",
          padding: "64px 48px",
          fontFamily: "'Inter', sans-serif",
          minHeight: "520px",
        }}
      >
        {/* Top corner scan line */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "1px",
            background: "linear-gradient(90deg, transparent 0%, rgba(139,92,246,0.8) 30%, rgba(99,102,241,0.8) 70%, transparent 100%)",
          }}
        />

        {/* Micro-text corner TL */}
        <div
          style={{
            position: "absolute",
            top: "10px",
            left: "16px",
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "8px",
            color: "rgba(139,92,246,0.4)",
            letterSpacing: "0.1em",
          }}
        >
          MODULE: HERO_CARD // STATUS: RENDERING
        </div>

        {/* Micro-text corner TR */}
        <div
          style={{
            position: "absolute",
            top: "10px",
            right: "16px",
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "8px",
            color: "rgba(45,212,191,0.4)",
            letterSpacing: "0.1em",
          }}
        >
          V2.5.1 // GT_NODE
        </div>

        {/* Bottom scan line */}
        <div
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            height: "1px",
            background: "linear-gradient(90deg, transparent 0%, rgba(45,212,191,0.4) 50%, transparent 100%)",
          }}
        />

        {/* Inner glow */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            width: "60%",
            height: "60%",
            background: "radial-gradient(ellipse, rgba(99,102,241,0.06) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        {/* Corner brackets */}
        {[
          { top: "16px", left: "16px", transform: "none" },
          { top: "16px", right: "16px", transform: "scaleX(-1)" },
          { bottom: "16px", left: "16px", transform: "scaleY(-1)" },
          { bottom: "16px", right: "16px", transform: "scale(-1,-1)" },
        ].map((pos, i) => (
          <div
            key={i}
            style={{
              position: "absolute",
              width: "20px",
              height: "20px",
              borderTop: i < 2 ? "1.5px solid rgba(99,102,241,0.3)" : "none",
              borderBottom: i >= 2 ? "1.5px solid rgba(99,102,241,0.3)" : "none",
              borderLeft: i % 2 === 0 ? "1.5px solid rgba(99,102,241,0.3)" : "none",
              borderRight: i % 2 !== 0 ? "1.5px solid rgba(99,102,241,0.3)" : "none",
              ...pos,
            }}
          />
        ))}

        <div className="flex flex-col lg:flex-row gap-12 items-center justify-between relative z-10">
          {/* Left content */}
          <div className="flex-1 text-center lg:text-left">
            {/* Status badge */}
            <div className="inline-flex items-center gap-2 mb-6">
              <div
                style={{
                  width: "8px",
                  height: "8px",
                  borderRadius: "50%",
                  background: "#f43f5e",
                  boxShadow: pulse ? "0 0 8px #f43f5e, 0 0 16px rgba(244,63,94,0.5)" : "0 0 4px rgba(244,63,94,0.3)",
                  transition: "box-shadow 0.4s",
                }}
              />
              <span
                style={{
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "11px",
                  color: "#f43f5e",
                  letterSpacing: "0.12em",
                  fontWeight: 500,
                }}
              >
                HTTP/502 — GATEWAY_ERROR
              </span>
            </div>

            {/* Main title */}
            <h1
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "clamp(32px, 5vw, 64px)",
                fontWeight: 900,
                color: "#FFFFFF",
                letterSpacing: "-0.02em",
                lineHeight: 1.05,
                marginBottom: "8px",
                textShadow: "0 0 40px rgba(139,92,246,0.25)",
              }}
            >
              STATUS: 502
            </h1>
            <h1
              style={{
                fontFamily: "'Inter', sans-serif",
                fontSize: "clamp(28px, 4vw, 54px)",
                fontWeight: 900,
                background: "linear-gradient(135deg, #8b5cf6 0%, #6366f1 50%, #2dd4bf 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                letterSpacing: "-0.02em",
                lineHeight: 1.05,
                marginBottom: "24px",
              }}
            >
              BAD GATEWAY
            </h1>

            <p
              style={{
                color: "#9ca3af",
                fontSize: "clamp(15px, 1.5vw, 18px)",
                lineHeight: 1.7,
                maxWidth: "520px",
                marginBottom: "36px",
              }}
            >
              Re-conectando el talento de Guatemala con el futuro digital. Una comunidad de builders, makers y disruptores que ejecutan sin pedir permiso.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
              <button
                style={{
                  background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
                  color: "#FFFFFF",
                  border: "none",
                  borderRadius: "12px",
                  padding: "14px 32px",
                  fontSize: "14px",
                  fontWeight: 700,
                  letterSpacing: "0.08em",
                  cursor: "pointer",
                  boxShadow: "0 0 30px rgba(99,102,241,0.5), 0 0 60px rgba(99,102,241,0.2), inset 0 1px 0 rgba(255,255,255,0.15)",
                  fontFamily: "'Inter', sans-serif",
                  transition: "all 0.25s",
                  position: "relative",
                  overflow: "hidden",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.boxShadow = "0 0 40px rgba(99,102,241,0.7), 0 0 80px rgba(99,102,241,0.3), inset 0 1px 0 rgba(255,255,255,0.15)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 0 30px rgba(99,102,241,0.5), 0 0 60px rgba(99,102,241,0.2), inset 0 1px 0 rgba(255,255,255,0.15)";
                }}
              >
                ⚡ FORZAR ENTRADA
              </button>

              <button
                style={{
                  background: "rgba(255,255,255,0.04)",
                  color: "#9ca3af",
                  border: "0.5px solid rgba(255,255,255,0.12)",
                  borderRadius: "12px",
                  padding: "14px 28px",
                  fontSize: "14px",
                  fontWeight: 600,
                  letterSpacing: "0.04em",
                  cursor: "pointer",
                  fontFamily: "'Inter', sans-serif",
                  transition: "all 0.2s",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = "#FFFFFF";
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.25)";
                  e.currentTarget.style.background = "rgba(255,255,255,0.08)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = "#9ca3af";
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)";
                  e.currentTarget.style.background = "rgba(255,255,255,0.04)";
                }}
              >
                Ver Manifiesto →
              </button>
            </div>

            {/* Stats row */}
            <div className="flex flex-wrap gap-6 mt-8 justify-center lg:justify-start">
              {[
                { value: "847+", label: "Nodos Activos", color: "#2dd4bf" },
                { value: "12", label: "Proyectos Live", color: "#8b5cf6" },
                { value: "3", label: "Ciudades", color: "#6366f1" },
              ].map((stat) => (
                <div key={stat.label} className="text-center lg:text-left">
                  <div
                    style={{
                      fontSize: "22px",
                      fontWeight: 800,
                      color: stat.color,
                      fontFamily: "'Inter', sans-serif",
                      textShadow: `0 0 16px ${stat.color}60`,
                    }}
                  >
                    {stat.value}
                  </div>
                  <div
                    style={{
                      fontSize: "11px",
                      color: "#9ca3af",
                      fontFamily: "'JetBrains Mono', monospace",
                      letterSpacing: "0.06em",
                    }}
                  >
                    {stat.label.toUpperCase()}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Terminal */}
          <div
            className="w-full lg:w-auto"
            style={{
              minWidth: "min(380px, 100%)",
              maxWidth: "420px",
              background: "rgba(3, 0, 20, 0.7)",
              backdropFilter: "blur(16px)",
              border: "0.5px solid rgba(255,255,255,0.08)",
              borderRadius: "16px",
              overflow: "hidden",
              flexShrink: 0,
            }}
          >
            {/* Terminal header */}
            <div
              style={{
                padding: "10px 16px",
                borderBottom: "0.5px solid rgba(255,255,255,0.06)",
                display: "flex",
                alignItems: "center",
                gap: "8px",
                background: "rgba(255,255,255,0.02)",
              }}
            >
              {["#f43f5e", "#fbbf24", "#2dd4bf"].map((c, i) => (
                <div key={i} style={{ width: "10px", height: "10px", borderRadius: "50%", background: c, opacity: 0.8 }} />
              ))}
              <span
                style={{
                  marginLeft: "8px",
                  fontFamily: "'JetBrains Mono', monospace",
                  fontSize: "11px",
                  color: "rgba(156,163,175,0.6)",
                  letterSpacing: "0.06em",
                }}
              >
                error_502 — bash
              </span>
            </div>
            {/* Terminal body */}
            <div style={{ padding: "16px", minHeight: "240px", fontFamily: "'JetBrains Mono', monospace", fontSize: "12px", lineHeight: "1.8" }}>
              {displayedLines.map((line, i) => (
                <div
                  key={i}
                  style={{
                    color: line.includes("ACTIVE") || line.includes("STABLE") ? "#2dd4bf"
                      : line.includes("ERROR") || line.includes("UNREACHABLE") || line.includes("TIMEOUT") ? "#f43f5e"
                      : line.includes("Initializing") || line.includes("Forcing") ? "#8b5cf6"
                      : "#9ca3af",
                  }}
                >
                  {line}
                </div>
              ))}
              {typedIndex < TERMINAL_LINES.length && (
                <div style={{ color: "#6366f1" }}>
                  {currentTyping}
                  <span
                    style={{
                      display: "inline-block",
                      width: "8px",
                      height: "14px",
                      background: "#6366f1",
                      marginLeft: "2px",
                      verticalAlign: "middle",
                      opacity: pulse ? 1 : 0,
                      transition: "opacity 0.2s",
                    }}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
