import React from "react";

const METRICS = [
  { value: "847+", label: "Miembros activos" },
  { value: "12", label: "Proyectos en producción" },
  { value: "24+", label: "Eventos por año" },
  { value: "3", label: "Ciudades conectadas" },
  { value: "98%", label: "Tasa de retención" },
];

export function MetricsBar() {
  return (
    <section
      style={{
        padding: "60px 24px",
        position: "relative",
        fontFamily: "'Inter', sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
        }}
      >
        {/* Divider with label */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "20px",
            marginBottom: "48px",
          }}
        >
          <div style={{ flex: 1, height: "1px", background: "rgba(255,255,255,0.06)" }} />
          <span
            style={{
              fontSize: "13px",
              color: "rgba(255,255,255,0.25)",
              letterSpacing: "0.08em",
              fontWeight: 500,
              whiteSpace: "nowrap",
            }}
          >
            NÚMEROS QUE IMPORTAN
          </span>
          <div style={{ flex: 1, height: "1px", background: "rgba(255,255,255,0.06)" }} />
        </div>

        {/* Metrics */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
            gap: "1px",
            background: "rgba(255,255,255,0.04)",
            borderRadius: "20px",
            overflow: "hidden",
            border: "1px solid rgba(255,255,255,0.06)",
          }}
        >
          {METRICS.map((m, i) => (
            <div
              key={m.label}
              style={{
                padding: "32px 24px",
                background: "rgba(10,8,28,0.8)",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "6px",
                textAlign: "center",
                transition: "background 0.2s",
                cursor: "default",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.background = "rgba(99,102,241,0.06)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.background = "rgba(10,8,28,0.8)";
              }}
            >
              <div
                style={{
                  fontSize: "36px",
                  fontWeight: 800,
                  color: "#fff",
                  letterSpacing: "-0.03em",
                  lineHeight: 1,
                  background:
                    i === 0
                      ? "linear-gradient(135deg, #8b5cf6, #6366f1)"
                      : i === 2
                      ? "linear-gradient(135deg, #6366f1, #2dd4bf)"
                      : i === 4
                      ? "linear-gradient(135deg, #2dd4bf, #6366f1)"
                      : "none",
                  WebkitBackgroundClip: [0, 2, 4].includes(i) ? "text" : undefined,
                  WebkitTextFillColor: [0, 2, 4].includes(i) ? "transparent" : undefined,
                  backgroundClip: [0, 2, 4].includes(i) ? "text" : undefined,
                }}
              >
                {m.value}
              </div>
              <div
                style={{
                  fontSize: "13px",
                  color: "rgba(255,255,255,0.35)",
                  fontWeight: 400,
                  letterSpacing: "-0.005em",
                }}
              >
                {m.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
