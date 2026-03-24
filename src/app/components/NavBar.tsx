import React, { useState, useEffect } from "react";

export function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  const links = ["Comunidad", "Eventos", "Proyectos", "Manifiesto"];

  return (
    <div
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        display: "flex",
        justifyContent: "center",
        padding: "20px 24px 0",
        fontFamily: "'Inter', sans-serif",
      }}
    >
      <nav
        style={{
          width: "100%",
          maxWidth: "1100px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "12px 20px",
          borderRadius: "16px",
          background: scrolled
            ? "rgba(10, 8, 28, 0.85)"
            : "rgba(10, 8, 28, 0.5)",
          backdropFilter: "blur(20px)",
          WebkitBackdropFilter: "blur(20px)",
          border: "1px solid rgba(255,255,255,0.06)",
          transition: "all 0.3s ease",
          boxShadow: scrolled ? "0 8px 32px rgba(0,0,0,0.4)" : "none",
        }}
      >
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div
            style={{
              width: "30px",
              height: "30px",
              borderRadius: "8px",
              background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 0 12px rgba(99,102,241,0.5)",
              flexShrink: 0,
            }}
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M2 3.5h10M2 7h7M2 10.5h4" stroke="#fff" strokeWidth="1.5" strokeLinecap="round"/>
              <circle cx="11.5" cy="10.5" r="1.5" fill="#2dd4bf"/>
            </svg>
          </div>
          <span
            style={{
              color: "#fff",
              fontSize: "15px",
              fontWeight: 700,
              letterSpacing: "0.01em",
            }}
          >
            ERROR_502
          </span>
        </div>

        {/* Center links */}
        <div
          className="hidden md:flex"
          style={{ gap: "4px", alignItems: "center" }}
        >
          {links.map((link) => (
            <a
              key={link}
              href="#"
              style={{
                color: "rgba(255,255,255,0.55)",
                fontSize: "14px",
                fontWeight: 500,
                textDecoration: "none",
                padding: "7px 14px",
                borderRadius: "8px",
                transition: "all 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = "#fff";
                e.currentTarget.style.background = "rgba(255,255,255,0.06)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = "rgba(255,255,255,0.55)";
                e.currentTarget.style.background = "transparent";
              }}
            >
              {link}
            </a>
          ))}
        </div>

        {/* Right CTA */}
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <a
            href="#"
            className="hidden md:block"
            style={{
              color: "rgba(255,255,255,0.55)",
              fontSize: "14px",
              fontWeight: 500,
              textDecoration: "none",
              padding: "7px 14px",
              borderRadius: "8px",
              transition: "color 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "#fff")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.55)")}
          >
            Iniciar sesión
          </a>
          <button
            style={{
              background: "#fff",
              color: "#0a081c",
              border: "none",
              borderRadius: "10px",
              padding: "8px 18px",
              fontSize: "14px",
              fontWeight: 600,
              cursor: "pointer",
              transition: "all 0.2s",
              letterSpacing: "-0.01em",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = "rgba(255,255,255,0.88)";
              e.currentTarget.style.transform = "translateY(-1px)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = "#fff";
              e.currentTarget.style.transform = "translateY(0)";
            }}
          >
            Unirse gratis
          </button>

          {/* Mobile burger */}
          <button
            className="md:hidden"
            style={{ background: "none", border: "none", cursor: "pointer", color: "#fff", padding: "4px" }}
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path
                d={mobileOpen ? "M4 4l12 12M16 4L4 16" : "M3 6h14M3 10h14M3 14h14"}
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div
            style={{
              position: "absolute",
              top: "calc(100% + 8px)",
              left: 0,
              right: 0,
              background: "rgba(10,8,28,0.97)",
              backdropFilter: "blur(24px)",
              border: "1px solid rgba(255,255,255,0.06)",
              borderRadius: "12px",
              padding: "8px",
              display: "flex",
              flexDirection: "column",
              gap: "2px",
            }}
          >
            {links.map((link) => (
              <a
                key={link}
                href="#"
                style={{
                  color: "rgba(255,255,255,0.7)",
                  fontSize: "15px",
                  fontWeight: 500,
                  textDecoration: "none",
                  padding: "12px 16px",
                  borderRadius: "8px",
                }}
              >
                {link}
              </a>
            ))}
            <div style={{ height: "1px", background: "rgba(255,255,255,0.06)", margin: "4px 0" }} />
            <button
              style={{
                background: "#fff",
                color: "#0a081c",
                border: "none",
                borderRadius: "8px",
                padding: "12px 16px",
                fontSize: "14px",
                fontWeight: 600,
                cursor: "pointer",
                margin: "4px 0",
              }}
            >
              Unirse gratis
            </button>
          </div>
        )}
      </nav>
    </div>
  );
}
