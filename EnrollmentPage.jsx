import { useState } from "react";
import { MOCK_COURSES } from "../data/mockData";
import { useCourses } from "../context/CourseContext";

function EnrollmentPage({ courseId, user, onEnroll, enrolled, navigate }) {
  // ✅ Read directly from context — always gets latest instructor courses
  const { visibleInstructorCourses } = useCourses();

  // Search instructor courses first, then mock courses
  const allCourses = [...visibleInstructorCourses, ...MOCK_COURSES];
  const course     = allCourses.find(c => c.id === courseId);

  const [loading, setLoading] = useState(false);
  const [done,    setDone]    = useState(enrolled);

  if (!course) {
    return (
      <div style={{ paddingTop: 140, textAlign: "center" }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
        <p style={{ color: "#94a3b8", fontSize: 16, marginBottom: 20 }}>
          Course not found.
        </p>
        <button
          onClick={() => navigate("/courses")}
          style={{ color: "#6C63FF", background: "none", border: "none", cursor: "pointer", fontSize: 15, fontWeight: 700 }}>
          ← Browse Courses
        </button>
      </div>
    );
  }

  const handleEnroll = async () => {
    if (!user) { navigate("/login"); return; }
    setLoading(true);
    await new Promise(r => setTimeout(r, 900));
    onEnroll(courseId);
    setDone(true);
    setLoading(false);
  };

  const displayLessons = (course.lessons?.length > 0)
    ? course.lessons.slice(0, 6)
    : Array.from(
        { length: Math.min(course.lessonCount || 0, 6) },
        (_, i) => ({
          id: i + 1,
          orderNumber: i + 1,
          title: `Lesson ${i + 1}: ${[
            "Introduction & Setup", "Core Fundamentals", "Building Projects",
            "Advanced Patterns",    "Testing & Debugging", "Deployment & Beyond",
          ][i]}`,
        })
      );

  const totalLessons = course.lessons?.length || course.lessonCount || 0;

  return (
    <div style={{ paddingTop: 68, minHeight: "100vh", background: "#f8f9fe" }}>

      {/* Back bar */}
      <div style={{ background: "#fff", borderBottom: "1px solid #e8ecf4", padding: "16px 28px" }}>
        <button
          onClick={() => navigate("/courses")}
          style={{ background: "none", border: "none", color: "#6C63FF", fontWeight: 600, fontSize: 14, cursor: "pointer" }}>
          ← Back to Courses
        </button>
      </div>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "48px 28px", display: "flex", gap: 44, alignItems: "flex-start", flexWrap: "wrap" }}>

        {/* ── Left column ─────────────────────────────────────────────────── */}
        <div style={{ flex: 1, minWidth: 300 }}>

          {/* Cover image / emoji */}
          <div style={{
            height: 260, borderRadius: 24, overflow: "hidden",
            background: course.coverColor || "linear-gradient(135deg,#6C63FF,#4f46e5)",
            display: "flex", alignItems: "center", justifyContent: "center",
            marginBottom: 32,
          }}>
            {course.image
              ? <img
                  src={course.image}
                  alt={course.title}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  onError={e => { e.currentTarget.style.display = "none"; }}
                />
              : <span style={{ fontSize: 84 }}>{course.emoji || "📚"}</span>
            }
          </div>

          <span style={{ padding: "5px 14px", borderRadius: 100, background: "#f0efff", color: "#6C63FF", fontSize: 12, fontWeight: 700 }}>
            {course.category}
          </span>

          <h1 style={{ fontSize: 34, fontWeight: 800, color: "#1a1a2e", marginTop: 16, marginBottom: 16, lineHeight: 1.3, letterSpacing: "-0.5px" }}>
            {course.title}
          </h1>

          <p style={{ fontSize: 16, color: "#64748b", lineHeight: 1.8, marginBottom: 32 }}>
            {course.description || "No description available."}
          </p>

          {/* Meta grid */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 36 }}>
            {[
              ["👨‍🏫", "Instructor", course.instructorName || "Instructor"],
              ["📖",   "Lessons",    `${totalLessons} lessons`],
              ["👥",   "Students",   `${(course.enrolledCount || 0).toLocaleString()} enrolled`],
              ["⭐",   "Rating",     course.rating ? `${course.rating} / 5.0` : "New"],
            ].map(([icon, label, val]) => (
              <div key={label} style={{ background: "#fff", borderRadius: 14, padding: "14px 16px", display: "flex", gap: 12, alignItems: "center", boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>
                <span style={{ fontSize: 22 }}>{icon}</span>
                <div>
                  <div style={{ fontSize: 11, color: "#94a3b8", textTransform: "uppercase", letterSpacing: 0.5 }}>{label}</div>
                  <div style={{ fontSize: 14, fontWeight: 700, color: "#1a1a2e", marginTop: 2 }}>{val}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Curriculum */}
          {displayLessons.length > 0 && (
            <div style={{ background: "#fff", borderRadius: 18, padding: "24px", boxShadow: "0 2px 8px rgba(0,0,0,0.04)" }}>
              <h3 style={{ fontSize: 16, fontWeight: 700, color: "#1a1a2e", marginBottom: 16 }}>
                Course Curriculum
              </h3>
              {displayLessons.map((l, i) => (
                <div key={l.id || i} style={{ display: "flex", gap: 14, alignItems: "center", padding: "12px 0", borderBottom: i < displayLessons.length - 1 ? "1px solid #f0f4f8" : "none" }}>
                  <div style={{ width: 30, height: 30, borderRadius: "50%", background: "#f0efff", color: "#6C63FF", fontSize: 13, fontWeight: 700, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                    {l.orderNumber}
                  </div>
                  <span style={{ fontSize: 14, color: "#4a5568", flex: 1 }}>{l.title}</span>
                  {l.duration && <span style={{ fontSize: 12, color: "#94a3b8" }}>{l.duration}</span>}
                </div>
              ))}
              {totalLessons > 6 && (
                <p style={{ color: "#94a3b8", fontSize: 13, marginTop: 14 }}>
                  + {totalLessons - 6} more lessons after enrolling
                </p>
              )}
            </div>
          )}
        </div>

        {/* ── Right sticky enroll card ─────────────────────────────────────── */}
        <div style={{ width: 340, position: "sticky", top: 90 }}>
          <div style={{ background: "#fff", borderRadius: 24, padding: "36px 30px", boxShadow: "0 16px 48px rgba(108,99,255,0.12)", border: "1px solid #f0f4f8" }}>

            <div style={{ marginBottom: 24 }}>
              <div style={{ fontSize: 38, fontWeight: 800, color: "#1a1a2e" }}>Free</div>
              <div style={{ fontSize: 13, color: "#94a3b8" }}>No credit card needed</div>
            </div>

            {done ? (
              <div style={{ textAlign: "center" }}>
                <div style={{ fontSize: 48, marginBottom: 12 }}>🎉</div>
                <div style={{ fontSize: 18, fontWeight: 800, color: "#1a1a2e", marginBottom: 8 }}>
                  You're enrolled!
                </div>
                <p style={{ color: "#64748b", fontSize: 14, marginBottom: 20 }}>
                  Head to My Courses to start learning.
                </p>
                <button
                  onClick={() => navigate("/my-courses")}
                  style={{ width: "100%", padding: "14px", background: "linear-gradient(135deg,#6C63FF,#4f46e5)", color: "#fff", border: "none", borderRadius: 12, fontWeight: 700, fontSize: 15, cursor: "pointer" }}>
                  Go to My Courses →
                </button>
              </div>
            ) : (
              <button
                onClick={handleEnroll}
                disabled={loading}
                style={{ width: "100%", padding: "16px", background: loading ? "#c4c4f0" : "linear-gradient(135deg,#6C63FF,#4f46e5)", color: "#fff", border: "none", borderRadius: 12, fontWeight: 700, fontSize: 16, cursor: loading ? "not-allowed" : "pointer", marginBottom: 16, boxShadow: loading ? "none" : "0 4px 16px rgba(108,99,255,0.3)", transition: "all 0.2s" }}>
                {loading ? "Enrolling…" : "Enroll Now — Free"}
              </button>
            )}

            <ul style={{ listStyle: "none", padding: 0, display: "flex", flexDirection: "column", gap: 10, borderTop: "1px solid #f0f4f8", paddingTop: 20, marginTop: done ? 0 : 0 }}>
              {["Full course access", "Progress tracking", "Completion certificate", "Lifetime access"].map(p => (
                <li key={p} style={{ display: "flex", gap: 10, fontSize: 14, color: "#4a5568" }}>
                  <span style={{ color: "#6C63FF", fontWeight: 700 }}>✓</span> {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EnrollmentPage;
