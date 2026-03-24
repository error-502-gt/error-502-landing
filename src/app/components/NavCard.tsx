import React, { useState } from "react";

export function NavCard() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="w-full px-4 pt-6">
      <nav
        style={{
          background: "rgba(15, 23, 42, 0.55)",
          backdropFilter: "blur(24px)",
          WebkitBackdropFilter: "blur(24px)",
          border: "0.5px solid rgba(255,255,255,0.07)",
          borderRadius: "16px",
          fontFamily: "'Inter', sans-serif",
        }}
        className="w-full max-w-7xl mx-auto px-6 py-4 flex items-center justify-between relative overflow-hidden"
      >
        {/* Scan line */}
        <div
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "1px",
            background: "linear-gradient(90deg, transparent, rgba(99,102,241,0.6), rgba(139,92,246,0.6), transparent)",
          }}
        />

        {/* Terminal micro-text left */}
        <div
          style={{
            position: "absolute",
            bottom: "4px",
            left: "12px",
            fontFamily: "'JetBrains Mono', monospace",
            fontSize: "8px",
            color: "rgba(99,102,241,0.35)",
            letterSpacing: "0.08em",
          }}
        >
          SYSTEM_STABLE: FALSE // NAV_MODULE: ACTIVE
        </div>

        {/* Logo */}
        <div className="flex items-center gap-3">
          <div
            style={{
              width: "32px",
              height: "32px",
              background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
              borderRadius: "8px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 0 16px rgba(139,92,246,0.5)",
              flexShrink: 0,
            }}
          >
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M2 4h12M2 8h8M2 12h5" stroke="#fff" strokeWidth="1.5" strokeLinecap="round"/>
              <circle cx="13" cy="12" r="2" fill="#2dd4bf"/>
            </svg>
          </div>
          <span
            style={{
              color: "#FFFFFF",
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "15px",
              fontWeight: 700,
              letterSpacing: "0.04em",
            }}
          >
            ERROR_502
          </span>
          <span
            style={{
              background: "rgba(244,63,94,0.15)",
              border: "0.5px solid rgba(244,63,94,0.4)",
              color: "#f43f5e",
              fontFamily: "'JetBrains Mono', monospace",
              fontSize: "9px",
              fontWeight: 600,
              padding: "2px 6px",
              borderRadius: "4px",
              letterSpacing: "0.1em",
            }}
          >
            BETA
          </span>
        </div>

        {/* Nav links desktop */}
        <div className="hidden md:flex items-center gap-8">
          {["Manifiesto", "Comunidad", "Eventos", "Proyectos"].map((link) => (
            <a
              key={link}
              href="#"
              style={{
                color: "#9ca3af",
                fontSize: "13px",
                fontWeight: 500,
                letterSpacing: "0.02em",
                textDecoration: "none",
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#FFFFFF")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#9ca3af")}
            >
              {link}
            </a>
          ))}
        </div>

        {/* CTA */}
        <div className="flex items-center gap-3">
          <button
            style={{
              background: "linear-gradient(135deg, rgba(139,92,246,0.9), rgba(99,102,241,0.9))",
              color: "#FFFFFF",
              border: "0.5px solid rgba(139,92,246,0.5)",
              borderRadius: "10px",
              padding: "8px 20px",
              fontSize: "13px",
              fontWeight: 600,
              letterSpacing: "0.04em",
              cursor: "pointer",
              boxShadow: "0 0 20px rgba(139,92,246,0.35), 0 0 40px rgba(139,92,246,0.12)",
              transition: "all 0.2s",
              fontFamily: "'Inter', sans-serif",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.boxShadow = "0 0 28px rgba(139,92,246,0.55), 0 0 60px rgba(139,92,246,0.2)";
              e.currentTarget.style.transform = "translateY(-1px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.boxShadow = "0 0 20px rgba(139,92,246,0.35), 0 0 40px rgba(139,92,246,0.12)";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            Unirse
          </button>
          {/* Mobile menu button */}
          <button
            className="md:hidden"
            style={{ color: "#9ca3af", background: "none", border: "none", cursor: "pointer" }}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d={menuOpen ? "M4 4l12 12M16 4L4 16" : "M3 6h14M3 10h14M3 14h14"} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div
            style={{
              position: "absolute",
              top: "calc(100% + 8px)",
              left: 0,
              right: 0,
              background: "rgba(15,23,42,0.95)",
              backdropFilter: "blur(24px)",
              border: "0.5px solid rgba(255,255,255,0.07)",
              borderRadius: "12px",
              padding: "12px 0",
              zIndex: 50,
            }}
          >
            {["Manifiesto", "Comunidad", "Eventos", "Proyectos"].map((link) => (
              <a
                key={link}
                href="#"
                style={{
                  display: "block",
                  color: "#9ca3af",
                  fontSize: "14px",
                  fontWeight: 500,
                  padding: "10px 24px",
                  textDecoration: "none",
                }}
              >
                {link}
              </a>
            ))}
          </div>
        )}
      </nav>
    </div>
  );
}
