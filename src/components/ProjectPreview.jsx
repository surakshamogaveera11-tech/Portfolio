export default function ProjectPreview({ type }) {
  if (type === "navonmesh") {
    return (
      <div
        style={{
          height: "100%",
          padding: 14,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "radial-gradient(circle at 80% 20%, rgba(0,212,255,0.35), rgba(17,10,36,0.94) 68%)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: 5 }}>
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#f87171" }} />
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#fbbf24" }} />
            <span style={{ width: 8, height: 8, borderRadius: "50%", background: "#34d399" }} />
          </div>
          <span className="mono" style={{ fontSize: "0.66rem", color: "#38bdf8" }}>
            navonmesh-2k26.app
          </span>
        </div>
        <div style={{ textAlign: "left" }}>
          <div className="mono" style={{ fontSize: "0.66rem", color: "#c084fc", letterSpacing: "0.14em" }}>
            ANNUAL TECH &amp; CULTURAL FEST
          </div>
          <div style={{ fontFamily: "Space Grotesk, sans-serif", fontWeight: 700, fontSize: "1.3rem", color: "#fff" }}>
            NAVONMESH 2K26
          </div>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
          {["Events", "Schedule", "Register"].map((item) => (
            <div
              key={item}
              style={{
                padding: "7px 8px",
                borderRadius: 10,
                background: "rgba(255,255,255,0.08)",
                border: "1px solid rgba(56,189,248,0.28)",
                fontSize: "0.7rem",
                textAlign: "center",
                color: "#e0f2fe",
              }}
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (type === "attendance") {
    return (
      <div
        style={{
          height: "100%",
          padding: 14,
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "radial-gradient(circle at 20% 20%, rgba(14,165,233,0.34), rgba(14,9,30,0.95) 70%)",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span className="mono" style={{ fontSize: "0.68rem", color: "#7dd3fc" }}>
            ELIGIBILITY ENGINE
          </span>
          <span
            style={{
              padding: "3px 9px",
              borderRadius: 99,
              fontSize: "0.66rem",
              background: "rgba(52,211,153,0.18)",
              color: "#6ee7b7",
              border: "1px solid rgba(52,211,153,0.4)",
            }}
          >
            ELIGIBLE
          </span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div
            style={{
              width: 68,
              height: 68,
              borderRadius: "50%",
              background: "conic-gradient(#00d4ff 0 84%, rgba(255,255,255,0.12) 84% 100%)",
              display: "grid",
              placeItems: "center",
              flexShrink: 0,
            }}
          >
            <div
              style={{
                width: 52,
                height: 52,
                borderRadius: "50%",
                background: "#0d081d",
                display: "grid",
                placeItems: "center",
                fontWeight: 700,
                fontSize: "0.86rem",
                color: "#fff",
              }}
            >
              84%
            </div>
          </div>
          <div>
            <div style={{ fontWeight: 700, fontSize: "0.98rem", color: "#fff" }}>Attendance Tracker</div>
            <div style={{ fontSize: "0.74rem", color: "#cbd5e1", marginTop: 3 }}>
              42 / 50 classes · Above 75% exam threshold
            </div>
          </div>
        </div>
        <div style={{ display: "flex", gap: 8 }}>
          <div style={{ flex: 1, height: 8, borderRadius: 99, background: "rgba(0,212,255,0.45)" }} />
          <div style={{ width: "28%", height: 8, borderRadius: 99, background: "rgba(139,92,246,0.45)" }} />
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        height: "100%",
        padding: 14,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "radial-gradient(circle at 80% 15%, rgba(220,38,38,0.42), rgba(15,6,24,0.96) 68%)",
      }}
    >
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span className="mono" style={{ fontSize: "0.66rem", color: "#fca5a5" }}>
          FIRE &amp; BLOOD // UI STUDY
        </span>
        <span className="mono" style={{ fontSize: "0.66rem", color: "#ddd6fe" }}>
          FLEXBOX
        </span>
      </div>
      <div>
        <div style={{ fontFamily: "Space Grotesk, sans-serif", fontWeight: 700, fontSize: "1.22rem", color: "#fff" }}>
          HOUSE OF THE DRAGON
        </div>
        <div style={{ fontSize: "0.75rem", color: "#e2d9f3", marginTop: 4 }}>
          Season Showcase · Interactive Episode Cards
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 8 }}>
        {["S1 · E01", "S1 · E08", "S2 · E04"].map((ep) => (
          <div
            key={ep}
            style={{
              padding: "8px 6px",
              borderRadius: 10,
              background: "linear-gradient(135deg, rgba(185,28,28,0.35), rgba(124,58,237,0.28))",
              border: "1px solid rgba(248,113,113,0.32)",
              fontSize: "0.68rem",
              textAlign: "center",
              color: "#fee2e2",
            }}
          >
            {ep}
          </div>
        ))}
      </div>
    </div>
  );
}
