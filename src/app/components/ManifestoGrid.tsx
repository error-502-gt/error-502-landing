import React, { useState } from "react";

const glassCard = {
  background: "rgba(15, 23, 42, 0.45)",
  backdropFilter: "blur(24px)",
  WebkitBackdropFilter: "blur(24px)",
  border: "0.5px solid rgba(255,255,255,0.07)",
  borderRadius: "20px",
  fontFamily: "'Inter', sans-serif",
  position: "relative" as const,
  overflow: "hidden" as const,
};

function CardScanLine({ color = "rgba(139,92,246,0.6)" }: { color?: string }) {
  return (
    <div
      style={{
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        height: "1px",
        background: `linear-gradient(90deg, transparent, ${color}, transparent)`,
      }}
    />
  );
}

function MicroText({ text, position }: { text: string; position: "tl" | "br" | "tr" | "bl" }) {
  const posStyle: React.CSSProperties = {
    position: "absolute",
    fontFamily: "'JetBrains Mono', monospace",
    fontSize: "7.5px",
    color: "rgba(99,102,241,0.3)",
    letterSpacing: "0.08em",
    ...(position === "tl" ? { top: "8px", left: "12px" } :
      position === "br" ? { bottom: "8px", right: "12px" } :
      position === "tr" ? { top: "8px", right: "12px" } :
      { bottom: "8px", left: "12px" }),
  };
  return <div style={posStyle}>{text}</div>;
}

function StatusDot({ active, color = "#2dd4bf" }: { active?: boolean; color?: string }) {
  return (
    <div
      style={{
        width: "7px",
        height: "7px",
        borderRadius: "50%",
        background: active ? color : "rgba(255,255,255,0.15)",
        boxShadow: active ? `0 0 8px ${color}` : "none",
        flexShrink: 0,
      }}
    />
  );
}

const PILLARS = [
  {
    id: "comunidad",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <circle cx="10" cy="10" r="4" stroke="#2dd4bf" strokeWidth="1.5"/>
        <circle cx="20" cy="10" r="4" stroke="#2dd4bf" strokeWidth="1.5" strokeOpacity="0.5"/>
        <path d="M2 24c0-4.4 3.6-8 8-8s8 3.6 8 8" stroke="#2dd4bf" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M18 18c2.2 0 6 1.8 6 6" stroke="#2dd4bf" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.5"/>
      </svg>
    ),
    label: "COMUNIDAD",
    title: "Red de Nodos",
    description: "Builders, diseñadores, fundadores y hackers unidos por un solo protocolo: ejecutar sin pedir permiso.",
    status: "NODE_847: ONLINE",
    statusColor: "#2dd4bf",
    stat: "847",
    statLabel: "MIEMBROS",
    microText: "CLUSTER_ID: GT-001",
    accent: "#2dd4bf",
    span: "col-span-1 md:col-span-2",
  },
  {
    id: "ejecucion",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M6 14L12 8L18 14L24 8" stroke="#8b5cf6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M6 20L10 16L14 20L18 16L22 20" stroke="#8b5cf6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" strokeOpacity="0.5"/>
        <circle cx="22" cy="22" r="3" fill="#2dd4bf"/>
      </svg>
    ),
    label: "EJECUCIÓN",
    title: "Velocidad > Perfección",
    description: "Lanzamos. Iteramos. Repetimos. El código en producción vale más que el plan perfecto.",
    status: "DEPLOY: SUCCESS",
    statusColor: "#2dd4bf",
    stat: "12",
    statLabel: "PROYECTOS LIVE",
    microText: "PIPELINE: RUNNING",
    accent: "#8b5cf6",
    span: "col-span-1",
  },
  {
    id: "impacto",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <circle cx="14" cy="14" r="10" stroke="#6366f1" strokeWidth="1.5" strokeDasharray="4 2"/>
        <circle cx="14" cy="14" r="5" stroke="#6366f1" strokeWidth="1.5"/>
        <circle cx="14" cy="14" r="2" fill="#6366f1"/>
        <path d="M14 4V1M14 27V24M4 14H1M27 14H24" stroke="#6366f1" strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.4"/>
      </svg>
    ),
    label: "IMPACTO",
    title: "Guatemala → Mundo",
    description: "Cada proyecto local es una señal global. Redefinimos lo que es posible desde aquí.",
    status: "REACH: GLOBAL",
    statusColor: "#6366f1",
    stat: "3",
    statLabel: "CIUDADES ACTIVAS",
    microText: "BROADCAST: ENABLED",
    accent: "#6366f1",
    span: "col-span-1",
  },
  {
    id: "aprendizaje",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <rect x="4" y="6" width="20" height="16" rx="2" stroke="#2dd4bf" strokeWidth="1.5"/>
        <path d="M10 12h8M10 16h5" stroke="#2dd4bf" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M14 6V4" stroke="#2dd4bf" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    label: "APRENDIZAJE",
    title: "Conocimiento Abierto",
    description: "Workshops, talks y proyectos reales. El conocimiento se multiplica cuando se comparte en red.",
    status: "SESSION: ACTIVE",
    statusColor: "#2dd4bf",
    stat: "24+",
    statLabel: "EVENTOS / AÑO",
    microText: "KNOWLEDGE_BASE: GROWING",
    accent: "#2dd4bf",
    span: "col-span-1",
  },
  {
    id: "network",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <circle cx="14" cy="5" r="3" stroke="#f43f5e" strokeWidth="1.5"/>
        <circle cx="5" cy="22" r="3" stroke="#f43f5e" strokeWidth="1.5" strokeOpacity="0.7"/>
        <circle cx="23" cy="22" r="3" stroke="#f43f5e" strokeWidth="1.5" strokeOpacity="0.7"/>
        <path d="M14 8L5 19M14 8L23 19M5 19H23" stroke="#f43f5e" strokeWidth="1" strokeOpacity="0.4"/>
      </svg>
    ),
    label: "RED",
    title: "Conexiones Reales",
    description: "Las oportunidades nacen de las conversaciones. Conecta con los nodos correctos.",
    status: "NETWORK: ALIVE",
    statusColor: "#f43f5e",
    stat: "∞",
    statLabel: "CONEXIONES",
    microText: "TOPOLOGY: MESH",
    accent: "#f43f5e",
    span: "col-span-1",
  },
  {
    id: "innovacion",
    icon: (
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
        <path d="M14 4L16.5 10.5H23L17.75 14.5L19.5 21L14 17.5L8.5 21L10.25 14.5L5 10.5H11.5L14 4Z" stroke="#8b5cf6" strokeWidth="1.5" strokeLinejoin="round"/>
      </svg>
    ),
    label: "INNOVACIÓN",
    title: "Construye el Futuro",
    description: "AI, Web3, sistemas emergentes. Exploramos las fronteras donde otros aún no llegan.",
    status: "FRONTIER: OPEN",
    statusColor: "#8b5cf6",
    stat: "0→1",
    statLabel: "PARADIGMA",
    microText: "INNOVATION_IDX: MAX",
    accent: "#8b5cf6",
    span: "col-span-1 md:col-span-2",
  },
];

export function ManifestoGrid() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <div className="w-full px-4 mt-4">
      <div className="w-full max-w-7xl mx-auto">
        {/* Section header */}
        <div className="mb-6 flex items-center gap-4">
          <div
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "10px",
              color: "rgba(139,92,246,0.6)",
              letterSpacing: "0.14em",
            }}
          >
            // SECTION_02 — EL_MANIFIESTO
          </div>
          <div style={{ flex: 1, height: "0.5px", background: "rgba(255,255,255,0.06)" }} />
          <div
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "10px",
              color: "rgba(45,212,191,0.5)",
              letterSpacing: "0.08em",
            }}
          >
            6 PILLARS_LOADED
          </div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
          {PILLARS.map((pillar) => {
            const isHovered = hovered === pillar.id;
            return (
              <div
                key={pillar.id}
                className={`${pillar.span} group`}
                style={{
                  ...glassCard,
                  padding: "28px",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  transform: isHovered ? "translateY(-3px)" : "translateY(0)",
                  boxShadow: isHovered
                    ? `0 16px 40px rgba(0,0,0,0.4), 0 0 0 0.5px ${pillar.accent}30, inset 0 1px 0 rgba(255,255,255,0.05)`
                    : "0 4px 20px rgba(0,0,0,0.2), inset 0 1px 0 rgba(255,255,255,0.03)",
                  borderColor: isHovered ? `${pillar.accent}25` : "rgba(255,255,255,0.07)",
                }}
                onMouseEnter={() => setHovered(pillar.id)}
                onMouseLeave={() => setHovered(null)}
              >
                <CardScanLine color={`${pillar.accent}60`} />
                <MicroText text={pillar.microText} position="br" />

                {/* Top row */}
                <div className="flex items-start justify-between mb-4">
                  <div
                    style={{
                      width: "52px",
                      height: "52px",
                      background: `${pillar.accent}12`,
                      border: `0.5px solid ${pillar.accent}25`,
                      borderRadius: "14px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      boxShadow: isHovered ? `0 0 20px ${pillar.accent}25` : "none",
                      transition: "box-shadow 0.3s",
                      flexShrink: 0,
                    }}
                  >
                    {pillar.icon}
                  </div>

                  {/* Stat badge */}
                  <div className="text-right">
                    <div
                      style={{
                        fontSize: "24px",
                        fontWeight: 800,
                        color: pillar.accent,
                        fontFamily: "'Inter', sans-serif",
                        lineHeight: 1,
                        textShadow: `0 0 20px ${pillar.accent}50`,
                      }}
                    >
                      {pillar.stat}
                    </div>
                    <div
                      style={{
                        fontFamily: "'JetBrains Mono', monospace",
                        fontSize: "8.5px",
                        color: "rgba(156,163,175,0.6)",
                        letterSpacing: "0.1em",
                        marginTop: "2px",
                      }}
                    >
                      {pillar.statLabel}
                    </div>
                  </div>
                </div>

                {/* Label */}
                <div
                  style={{
                    fontFamily: "'JetBrains Mono', monospace",
                    fontSize: "9.5px",
                    color: pillar.accent,
                    letterSpacing: "0.14em",
                    marginBottom: "6px",
                    opacity: 0.8,
                  }}
                >
                  {pillar.label}
                </div>

                {/* Title */}
                <h3
                  style={{
                    color: "#FFFFFF",
                    fontSize: "17px",
                    fontWeight: 700,
                    marginBottom: "10px",
                    letterSpacing: "-0.01em",
                    fontFamily: "'Inter', sans-serif",
                  }}
                >
                  {pillar.title}
                </h3>

                {/* Description */}
                <p
                  style={{
                    color: "#9ca3af",
                    fontSize: "13px",
                    lineHeight: 1.65,
                    marginBottom: "16px",
                    fontFamily: "'Inter', sans-serif",
                  }}
                >
                  {pillar.description}
                </p>

                {/* Status indicator */}
                <div className="flex items-center gap-2">
                  <StatusDot active color={pillar.statusColor} />
                  <span
                    style={{
                      fontFamily: "'JetBrains Mono', monospace",
                      fontSize: "9.5px",
                      color: pillar.statusColor,
                      letterSpacing: "0.08em",
                      opacity: 0.8,
                    }}
                  >
                    {pillar.status}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
