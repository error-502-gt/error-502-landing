import React, { useState, useEffect } from "react";

const glassCard: React.CSSProperties = {
  background: "rgba(15, 23, 42, 0.45)",
  backdropFilter: "blur(24px)",
  WebkitBackdropFilter: "blur(24px)",
  border: "0.5px solid rgba(255,255,255,0.07)",
  borderRadius: "20px",
  fontFamily: "'Inter', sans-serif",
  position: "relative",
  overflow: "hidden",
};

function CardScanLine({ color = "rgba(139,92,246,0.5)" }: { color?: string }) {
  return (
    <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: "1px", background: `linear-gradient(90deg, transparent, ${color}, transparent)` }} />
  );
}

const EVENTS = [
  { name: "Build Night #12", date: "MAR 15", type: "PRESENCIAL", status: "OPEN", color: "#2dd4bf" },
  { name: "AI Builders Summit", date: "MAR 22", type: "HÍBRIDO", status: "SOON", color: "#8b5cf6" },
  { name: "Hackathon GT 2026", date: "ABR 05", type: "PRESENCIAL", status: "OPEN", color: "#6366f1" },
  { name: "Web3 Deep Dive", date: "ABR 18", type: "ONLINE", status: "OPEN", color: "#2dd4bf" },
];

const MEMBERS = [
  { initials: "AV", color: "#6366f1" },
  { initials: "MR", color: "#8b5cf6" },
  { initials: "JC", color: "#2dd4bf" },
  { initials: "PL", color: "#f43f5e" },
  { initials: "KS", color: "#6366f1" },
  { initials: "DG", color: "#8b5cf6" },
  { initials: "+", color: "rgba(255,255,255,0.1)" },
];

function SystemLog() {
  const logs = [
    { time: "09:41:02", msg: "user@node_847 joined the cluster", color: "#2dd4bf" },
    { time: "09:41:15", msg: "project 'infra-gt' pushed to prod", color: "#8b5cf6" },
    { time: "09:42:03", msg: "ERROR: connection_timeout — retrying...", color: "#f43f5e" },
    { time: "09:42:04", msg: "RETRY: connection established", color: "#2dd4bf" },
    { time: "09:43:11", msg: "build_night #12 RSVP: 47 confirmed", color: "#6366f1" },
    { time: "09:44:20", msg: "new_node online: 'San Pedro, GT'", color: "#2dd4bf" },
    { time: "09:45:00", msg: "STATUS_CHECK: all systems nominal", color: "#8b5cf6" },
  ];

  const [visible, setVisible] = useState(3);

  useEffect(() => {
    const t = setInterval(() => {
      setVisible((v) => (v >= logs.length ? logs.length : v + 1));
    }, 1200);
    return () => clearInterval(t);
  }, []);

  return (
    <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", lineHeight: "1.9" }}>
      {logs.slice(0, visible).map((log, i) => (
        <div key={i} className="flex gap-3">
          <span style={{ color: "rgba(156,163,175,0.4)", flexShrink: 0 }}>{log.time}</span>
          <span style={{ color: log.color }}>{log.msg}</span>
        </div>
      ))}
      {visible < logs.length && (
        <div style={{ color: "rgba(99,102,241,0.5)" }}>
          <span style={{ display: "inline-block", animation: "blink 1s infinite" }}>▋</span>
        </div>
      )}
    </div>
  );
}

export function BottomSection() {
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);

  return (
    <div className="w-full px-4 mt-4 mb-4">
      <div className="w-full max-w-7xl mx-auto">

        {/* Section header */}
        <div className="mb-6 flex items-center gap-4">
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", color: "rgba(139,92,246,0.6)", letterSpacing: "0.14em" }}>
            // SECTION_03 — SISTEMA_VIVO
          </div>
          <div style={{ flex: 1, height: "0.5px", background: "rgba(255,255,255,0.06)" }} />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">

          {/* Events card */}
          <div style={{ ...glassCard, padding: "24px" }}>
            <CardScanLine color="rgba(45,212,191,0.5)" />
            <div style={{ position: "absolute", bottom: "8px", right: "12px", fontFamily: "'JetBrains Mono', monospace", fontSize: "7.5px", color: "rgba(45,212,191,0.3)", letterSpacing: "0.08em" }}>
              CALENDAR_SYNC: ON
            </div>

            <div className="flex items-center gap-2 mb-5">
              <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#2dd4bf", boxShadow: "0 0 8px #2dd4bf" }} />
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", color: "#2dd4bf", letterSpacing: "0.12em" }}>
                PRÓXIMOS_EVENTOS
              </span>
            </div>

            <div className="flex flex-col gap-2">
              {EVENTS.map((event) => (
                <div
                  key={event.name}
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    border: "0.5px solid rgba(255,255,255,0.06)",
                    borderRadius: "10px",
                    padding: "10px 12px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    cursor: "pointer",
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.06)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.03)"; }}
                >
                  <div>
                    <div style={{ color: "#FFFFFF", fontSize: "13px", fontWeight: 600, marginBottom: "2px" }}>{event.name}</div>
                    <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                      <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "9px", color: "rgba(156,163,175,0.6)", letterSpacing: "0.08em" }}>{event.date}</span>
                      <span style={{ background: `${event.color}18`, color: event.color, fontFamily: "'JetBrains Mono', monospace", fontSize: "8px", padding: "1px 6px", borderRadius: "4px", letterSpacing: "0.06em", border: `0.5px solid ${event.color}30` }}>
                        {event.type}
                      </span>
                    </div>
                  </div>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "9px", color: event.status === "OPEN" ? "#2dd4bf" : "#8b5cf6", letterSpacing: "0.06em" }}>
                    {event.status}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Live system log */}
          <div style={{ ...glassCard, padding: "24px" }}>
            <CardScanLine color="rgba(99,102,241,0.5)" />
            <div style={{ position: "absolute", bottom: "8px", left: "12px", fontFamily: "'JetBrains Mono', monospace", fontSize: "7.5px", color: "rgba(99,102,241,0.3)", letterSpacing: "0.08em" }}>
              LIVE_LOG // REFRESH: 1.2s
            </div>

            <div className="flex items-center justify-between mb-5">
              <div className="flex items-center gap-2">
                <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#6366f1", boxShadow: "0 0 8px #6366f1", animation: "pulse 2s infinite" }} />
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", color: "#6366f1", letterSpacing: "0.12em" }}>
                  SYSTEM_LOG
                </span>
              </div>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "9px", color: "rgba(45,212,191,0.5)", letterSpacing: "0.08em" }}>LIVE</span>
            </div>

            <div
              style={{
                background: "rgba(3,0,20,0.5)",
                borderRadius: "10px",
                padding: "14px",
                minHeight: "200px",
                border: "0.5px solid rgba(255,255,255,0.04)",
              }}
            >
              <SystemLog />
            </div>
          </div>

          {/* CTA Join card */}
          <div
            style={{
              ...glassCard,
              padding: "32px 24px",
              background: "rgba(15, 23, 42, 0.55)",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              minHeight: "340px",
            }}
          >
            <CardScanLine color="rgba(139,92,246,0.7)" />
            <div style={{ position: "absolute", top: "8px", right: "12px", fontFamily: "'JetBrains Mono', monospace", fontSize: "7.5px", color: "rgba(139,92,246,0.35)", letterSpacing: "0.08em" }}>
              JOIN_PROTOCOL: ACTIVE
            </div>

            {/* Inner purple glow */}
            <div style={{ position: "absolute", bottom: 0, left: "50%", transform: "translateX(-50%)", width: "80%", height: "40%", background: "radial-gradient(ellipse, rgba(139,92,246,0.08) 0%, transparent 70%)", pointerEvents: "none" }} />

            <div>
              <div className="flex items-center gap-2 mb-4">
                <div style={{ width: "8px", height: "8px", borderRadius: "50%", background: "#8b5cf6", boxShadow: "0 0 8px #8b5cf6" }} />
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", color: "#8b5cf6", letterSpacing: "0.12em" }}>
                  SOLICITAR_ACCESO
                </span>
              </div>

              <h3 style={{ color: "#FFFFFF", fontSize: "20px", fontWeight: 700, marginBottom: "8px", letterSpacing: "-0.01em", lineHeight: 1.3 }}>
                Únete al<br />
                <span style={{ background: "linear-gradient(135deg, #8b5cf6, #6366f1)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent", backgroundClip: "text" }}>
                  cluster.
                </span>
              </h3>

              <p style={{ color: "#9ca3af", fontSize: "13px", lineHeight: 1.65, marginBottom: "24px" }}>
                Sé parte de la red que está construyendo el ecosistema tecnológico de Guatemala.
              </p>

              {/* Member avatars */}
              <div className="flex items-center gap-1 mb-6">
                {MEMBERS.map((m, i) => (
                  <div
                    key={i}
                    style={{
                      width: "30px",
                      height: "30px",
                      borderRadius: "50%",
                      background: m.initials === "+" ? "rgba(255,255,255,0.06)" : `${m.color}25`,
                      border: `0.5px solid ${m.color}40`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontFamily: "'Inter', sans-serif",
                      fontSize: "10px",
                      fontWeight: 700,
                      color: m.initials === "+" ? "#9ca3af" : m.color,
                      marginLeft: i > 0 ? "-6px" : "0",
                      boxShadow: `0 0 8px ${m.color}20`,
                    }}
                  >
                    {m.initials}
                  </div>
                ))}
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "9px", color: "rgba(156,163,175,0.5)", marginLeft: "8px", letterSpacing: "0.06em" }}>
                  +840 nodos
                </span>
              </div>
            </div>

            {/* Email form */}
            {!joined ? (
              <div className="flex flex-col gap-2">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="tu@email.com"
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    border: "0.5px solid rgba(255,255,255,0.1)",
                    borderRadius: "10px",
                    padding: "12px 14px",
                    color: "#FFFFFF",
                    fontSize: "13px",
                    fontFamily: "'Inter', sans-serif",
                    outline: "none",
                    width: "100%",
                    boxSizing: "border-box",
                    transition: "border-color 0.2s",
                  }}
                  onFocus={(e) => { e.target.style.borderColor = "rgba(139,92,246,0.5)"; }}
                  onBlur={(e) => { e.target.style.borderColor = "rgba(255,255,255,0.1)"; }}
                />
                <button
                  onClick={() => { if (email) setJoined(true); }}
                  style={{
                    background: "linear-gradient(135deg, #8b5cf6, #6366f1)",
                    color: "#FFFFFF",
                    border: "none",
                    borderRadius: "10px",
                    padding: "12px",
                    fontSize: "13px",
                    fontWeight: 700,
                    letterSpacing: "0.06em",
                    cursor: "pointer",
                    boxShadow: "0 0 20px rgba(139,92,246,0.4)",
                    fontFamily: "'Inter', sans-serif",
                    transition: "all 0.2s",
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.boxShadow = "0 0 32px rgba(139,92,246,0.6)"; e.currentTarget.style.transform = "translateY(-1px)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.boxShadow = "0 0 20px rgba(139,92,246,0.4)"; e.currentTarget.style.transform = "translateY(0)"; }}
                >
                  SOLICITAR ACCESO →
                </button>
                <p style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "8.5px", color: "rgba(156,163,175,0.4)", textAlign: "center", letterSpacing: "0.06em" }}>
                  NO_SPAM // OPEN_SOURCE_COMMUNITY
                </p>
              </div>
            ) : (
              <div
                style={{
                  background: "rgba(45,212,191,0.08)",
                  border: "0.5px solid rgba(45,212,191,0.3)",
                  borderRadius: "10px",
                  padding: "16px",
                  textAlign: "center",
                }}
              >
                <div style={{ color: "#2dd4bf", fontSize: "20px", marginBottom: "6px" }}>✓</div>
                <div style={{ color: "#2dd4bf", fontFamily: "'JetBrains Mono', monospace", fontSize: "11px", letterSpacing: "0.1em" }}>
                  ACCESS_GRANTED
                </div>
                <div style={{ color: "#9ca3af", fontFamily: "'Inter', sans-serif", fontSize: "12px", marginTop: "4px" }}>
                  Bienvenido al cluster.
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            marginTop: "16px",
            padding: "20px 0",
            borderTop: "0.5px solid rgba(255,255,255,0.05)",
            display: "flex",
            flexWrap: "wrap",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "12px",
          }}
        >
          <div className="flex items-center gap-3">
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "13px", color: "#FFFFFF", fontWeight: 700, letterSpacing: "0.04em" }}>ERROR_502</span>
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", color: "rgba(156,163,175,0.4)", letterSpacing: "0.06em" }}>
              // COMUNIDAD TECNOLÓGICA // GUATEMALA
            </span>
          </div>
          <div className="flex items-center gap-2">
            <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#2dd4bf", boxShadow: "0 0 6px #2dd4bf" }} />
            <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "9px", color: "rgba(45,212,191,0.5)", letterSpacing: "0.08em" }}>
              ALL_SYSTEMS: RUNNING // v2.5.1 // {new Date().getFullYear()}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
