import { useRef } from "react";

function CertificatePage({ course, user, navigate }) {
  const certRef = useRef();

  if (!course) {
    return (
      <div style={{ paddingTop: 120, textAlign: "center", fontFamily: "'Sora',sans-serif" }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>🔒</div>
        <p style={{ color: "#94a3b8", fontSize: 16, marginBottom: 20 }}>No certificate found.</p>
        <button onClick={() => navigate("/my-courses")} style={{ padding: "12px 28px", background: "linear-gradient(135deg,#6C63FF,#4f46e5)", color: "#fff", border: "none", borderRadius: 10, fontWeight: 700, cursor: "pointer" }}>← My Courses</button>
      </div>
    );
  }

  const studentName = user?.name || "Student";
  const issueDate   = new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
  const certId      = `LP-${course.id}-${Date.now().toString(36).toUpperCase()}`;

  const handlePrint = () => window.print();

  return (
    <div style={{ minHeight: "100vh", background: "#f0f4ff", paddingTop: 88, paddingBottom: 60, fontFamily: "'Sora',sans-serif" }}>

      {/* Actions bar */}
      <div style={{ maxWidth: 860, margin: "0 auto 28px", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0 20px" }}>
        <button onClick={() => navigate("/my-courses")}
          style={{ background: "none", border: "none", color: "#6C63FF", fontWeight: 600, fontSize: 14, cursor: "pointer", display: "flex", alignItems: "center", gap: 6 }}>
          ← My Courses
        </button>
        <div style={{ display: "flex", gap: 10 }}>
          <button onClick={handlePrint}
            style={{ padding: "10px 22px", background: "linear-gradient(135deg,#6C63FF,#4f46e5)", color: "#fff", border: "none", borderRadius: 10, fontWeight: 700, fontSize: 14, cursor: "pointer", boxShadow: "0 4px 14px rgba(108,99,255,0.3)" }}>
            🖨️ Print / Save PDF
          </button>
          <button onClick={() => navigate("/courses")}
            style={{ padding: "10px 22px", background: "#fff", color: "#6C63FF", border: "1.5px solid #6C63FF", borderRadius: 10, fontWeight: 600, fontSize: 14, cursor: "pointer" }}>
            Browse More Courses
          </button>
        </div>
      </div>

      {/* Certificate */}
      <div ref={certRef} style={{
        maxWidth: 860, margin: "0 auto", background: "#fff",
        borderRadius: 24, overflow: "hidden",
        boxShadow: "0 20px 60px rgba(108,99,255,0.15)",
        border: "1px solid #e8ecf4",
      }}>

        {/* Top banner */}
        <div style={{ background: "linear-gradient(135deg,#0f0c29,#302b63,#24243e)", padding: "36px 48px 32px", textAlign: "center", position: "relative", overflow: "hidden" }}>
          {/* decorative circles */}
          <div style={{ position: "absolute", top: -40, left: -40, width: 160, height: 160, borderRadius: "50%", background: "rgba(108,99,255,0.15)" }} />
          <div style={{ position: "absolute", bottom: -30, right: -30, width: 120, height: 120, borderRadius: "50%", background: "rgba(167,139,250,0.12)" }} />

          <div style={{ fontSize: 44, marginBottom: 10 }}>🏆</div>
          <div style={{ fontSize: 13, fontWeight: 700, color: "#a78bfa", letterSpacing: 3, textTransform: "uppercase", marginBottom: 6 }}>LearnPath</div>
          <h1 style={{ fontSize: 28, fontWeight: 800, color: "#fff", letterSpacing: "-0.5px", margin: 0 }}>Certificate of Completion</h1>
        </div>

        {/* Body */}
        <div style={{ padding: "44px 60px 48px", textAlign: "center" }}>

          {/* Divider line with star */}
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 36 }}>
            <div style={{ flex: 1, height: 1, background: "linear-gradient(90deg,transparent,#c4b5fd)" }} />
            <span style={{ fontSize: 20 }}>⭐</span>
            <div style={{ flex: 1, height: 1, background: "linear-gradient(90deg,#c4b5fd,transparent)" }} />
          </div>

          <p style={{ fontSize: 15, color: "#94a3b8", marginBottom: 14, fontWeight: 500 }}>This is to certify that</p>

          <h2 style={{ fontSize: 38, fontWeight: 800, color: "#1a1a2e", letterSpacing: "-1px", marginBottom: 14,
            background: "linear-gradient(135deg,#6C63FF,#a78bfa)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            {studentName}
          </h2>

          <p style={{ fontSize: 15, color: "#64748b", marginBottom: 10 }}>has successfully completed the course</p>

          <div style={{ display: "inline-flex", alignItems: "center", gap: 12, background: "linear-gradient(135deg,#f0efff,#e8e6ff)", border: "1.5px solid #c4b5fd", borderRadius: 16, padding: "14px 28px", marginBottom: 32 }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: course.coverColor, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 22 }}>
              {course.emoji}
            </div>
            <div style={{ textAlign: "left" }}>
              <div style={{ fontSize: 18, fontWeight: 800, color: "#1a1a2e" }}>{course.title}</div>
              <div style={{ fontSize: 13, color: "#6C63FF", fontWeight: 600 }}>{course.category} · {course.level}</div>
            </div>
          </div>

          {/* Stats row */}
          <div style={{ display: "flex", justifyContent: "center", gap: 32, marginBottom: 36 }}>
            {[
              ["📚", `${course.lessonCount} Lessons`],
              ["👩‍🏫", course.instructorName],
              ["⭐", `${course.rating} Rating`],
            ].map(([icon, label]) => (
              <div key={label} style={{ textAlign: "center" }}>
                <div style={{ fontSize: 20, marginBottom: 4 }}>{icon}</div>
                <div style={{ fontSize: 13, color: "#64748b", fontWeight: 500 }}>{label}</div>
              </div>
            ))}
          </div>

          {/* Divider */}
          <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 32 }}>
            <div style={{ flex: 1, height: 1, background: "#f0f4f8" }} />
            <div style={{ flex: 1, height: 1, background: "#f0f4f8" }} />
          </div>

          {/* Footer row */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 20 }}>

            {/* Signature */}
            <div style={{ textAlign: "left" }}>
              <div style={{ fontSize: 22, fontWeight: 800, color: "#6C63FF", fontFamily: "Georgia, serif", marginBottom: 4, letterSpacing: 1 }}>
                {course.instructorName}
              </div>
              <div style={{ width: 120, height: 1.5, background: "#6C63FF", marginBottom: 6 }} />
              <div style={{ fontSize: 12, color: "#94a3b8" }}>Instructor</div>
            </div>

            {/* Seal */}
            <div style={{ textAlign: "center" }}>
              <div style={{ width: 80, height: 80, borderRadius: "50%", background: "linear-gradient(135deg,#6C63FF,#4f46e5)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 32, margin: "0 auto 6px", boxShadow: "0 4px 20px rgba(108,99,255,0.4)" }}>
                🏅
              </div>
              <div style={{ fontSize: 11, color: "#94a3b8", fontWeight: 600 }}>VERIFIED</div>
            </div>

            {/* Date + ID */}
            <div style={{ textAlign: "right" }}>
              <div style={{ fontSize: 15, fontWeight: 700, color: "#1a1a2e", marginBottom: 4 }}>{issueDate}</div>
              <div style={{ width: 120, height: 1.5, background: "#e2e8f0", marginBottom: 6, marginLeft: "auto" }} />
              <div style={{ fontSize: 12, color: "#94a3b8" }}>Issue Date</div>
              <div style={{ fontSize: 11, color: "#cbd5e0", marginTop: 8 }}>ID: {certId}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Print styles */}
      <style>{`
        @media print {
          body * { visibility: hidden; }
          #cert-print, #cert-print * { visibility: visible; }
          #cert-print { position: absolute; top: 0; left: 0; width: 100%; }
          button { display: none !important; }
        }
      `}</style>
    </div>
  );
}

export default CertificatePage;
