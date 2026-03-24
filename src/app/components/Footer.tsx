import React from "react";

const LINKS = {
  Comunidad: ["Miembros", "Proyectos", "Eventos", "Blog"],
  Recursos: ["Workshops", "Documentación", "Newsletter", "Podcast"],
  Compañía: ["Manifiesto", "Sobre nosotros", "Contacto", "Press"],
};

export function Footer() {
  return (
    <footer
      style={{
        padding: "60px 24px 40px",
        borderTop: "1px solid rgba(255,255,255,0.05)",
        fontFamily: "'Inter', sans-serif",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr repeat(3, 1fr)",
            gap: "40px",
          }}
          className="footer-grid"
        >
          {/* Brand col */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "16px" }}>
              <div
                style={{
                  width: "30px",
                  height: "30px",
                  borderRadius: "8px",
                  background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 0 12px rgba(99,102,241,0.4)",
                  flexShrink: 0,
                }}
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M2 3.5h10M2 7h7M2 10.5h4" stroke="#fff" strokeWidth="1.5" strokeLinecap="round"/>
                  <circle cx="11.5" cy="10.5" r="1.5" fill="#2dd4bf"/>
                </svg>
              </div>
              <span style={{ color: "#fff", fontSize: "15px", fontWeight: 700, letterSpacing: "0.01em" }}>
                ERROR_502
              </span>
            </div>
            <p style={{ fontSize: "14px", color: "rgba(255,255,255,0.3)", lineHeight: 1.65, maxWidth: "240px", marginBottom: "24px" }}>
              La comunidad tecnológica que está re-conectando Guatemala con el futuro digital.
            </p>
            {/* Status indicator */}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                background: "rgba(45,212,191,0.08)",
                border: "1px solid rgba(45,212,191,0.15)",
                borderRadius: "100px",
                padding: "5px 12px",
              }}
            >
              <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#2dd4bf", boxShadow: "0 0 6px #2dd4bf" }} />
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: "10px", color: "rgba(45,212,191,0.7)", letterSpacing: "0.08em" }}>
                SISTEMAS: OPERATIVOS
              </span>
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(LINKS).map(([section, links]) => (
            <div key={section}>
              <div
                style={{
                  fontSize: "11px",
                  fontWeight: 600,
                  color: "rgba(255,255,255,0.3)",
                  letterSpacing: "0.1em",
                  marginBottom: "16px",
                }}
              >
                {section.toUpperCase()}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {links.map((link) => (
                  <a
                    key={link}
                    href="#"
                    style={{
                      fontSize: "14px",
                      color: "rgba(255,255,255,0.4)",
                      textDecoration: "none",
                      transition: "color 0.2s",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.4)")}
                  >
                    {link}
                  </a>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div
          style={{
            marginTop: "56px",
            paddingTop: "24px",
            borderTop: "1px solid rgba(255,255,255,0.05)",
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "12px",
          }}
        >
          <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.2)" }}>
            © 2026 ERROR_502 · Comunidad Tecnológica Guatemala
          </span>
          <div style={{ display: "flex", gap: "24px" }}>
            {["Privacidad", "Términos", "Cookies"].map((link) => (
              <a
                key={link}
                href="#"
                style={{
                  fontSize: "13px",
                  color: "rgba(255,255,255,0.2)",
                  textDecoration: "none",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.5)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.2)")}
              >
                {link}
              </a>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr !important;
          }
        }
        @media (max-width: 480px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  );
}
