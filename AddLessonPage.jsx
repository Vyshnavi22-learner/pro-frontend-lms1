import { useState } from "react";
import { SideBar } from "../components/shared";
import { MOCK_COURSES } from "../data/mockData";
import { useCourses } from "../context/CourseContext";

function AddLessonPage({ courseId, lessons, onAddLesson, navigate }) {
  const { instructorCourses } = useCourses();
  const allCourses = [...instructorCourses, ...MOCK_COURSES];
  const course = allCourses.find((c) => c.id === courseId);

  const [title,    setTitle]    = useState("");
  const [duration, setDuration] = useState("");
  const [content,  setContent]  = useState("");
  const [success,  setSuccess]  = useState(false);
  const [error,    setError]    = useState("");

  const handleAdd = (e) => {
    e.preventDefault();
    setError("");
    if (!title.trim()) { setError("Lesson title is required."); return; }
    onAddLesson(courseId, {
      title:    title.trim(),
      duration: duration.trim() || "10 min",
      content:  content.trim(),
    });
    setSuccess(true);
    setTitle("");
    setDuration("");
    setContent("");
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div style={{ display: "flex", minHeight: "100vh", paddingTop: 68 }}>
      <SideBar
        user={{ role: "INSTRUCTOR", name: "Instructor" }}
        active="/instructor/dashboard"
        navigate={navigate}
      />

      <div style={{ flex: 1, padding: "40px 48px", background: "#f8f9fe" }}>
        {/* Breadcrumb */}
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 24, fontSize: 14 }}>
          <button onClick={() => navigate("/instructor/dashboard")}
            style={{ background: "none", border: "none", color: "#6C63FF", cursor: "pointer", fontWeight: 600 }}>
            Dashboard
          </button>
          <span style={{ color: "#cbd5e0" }}>/</span>
          <span style={{ color: "#94a3b8" }}>Add Lesson</span>
        </div>

        <h1 style={{ fontSize: 28, fontWeight: 800, color: "#1a1a2e", marginBottom: 6, letterSpacing: "-0.5px" }}>
          Add Lesson
        </h1>
        {course && (
          <p style={{ color: "#94a3b8", fontSize: 15, marginBottom: 36 }}>
            Adding to: <strong style={{ color: "#6C63FF" }}>{course.title}</strong>
          </p>
        )}

        <div style={{ display: "flex", gap: 32, alignItems: "flex-start" }}>

          {/* Form */}
          <div style={{ flex: 1, background: "#fff", borderRadius: 20, padding: 36, boxShadow: "0 4px 24px rgba(0,0,0,0.06)" }}>

            {success && (
              <div style={{ background: "#f0fdf4", border: "1.5px solid #bbf7d0", borderRadius: 14, padding: "16px 20px", marginBottom: 24, display: "flex", gap: 12, alignItems: "center" }}>
                <span style={{ fontSize: 22 }}>✅</span>
                <div style={{ fontWeight: 700, color: "#15803d" }}>Lesson added successfully!</div>
              </div>
            )}

            {error && (
              <div style={{ background: "#fff5f5", border: "1px solid #feb2b2", color: "#c53030", borderRadius: 10, padding: "12px 16px", fontSize: 14, marginBottom: 20 }}>
                {error}
              </div>
            )}

            <form onSubmit={handleAdd} style={{ display: "flex", flexDirection: "column", gap: 22 }}>

              {/* Title */}
              <div>
                <label style={{ fontSize: 13, fontWeight: 700, color: "#4a5568", display: "block", marginBottom: 8 }}>
                  Lesson Title *
                </label>
                <input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Introduction to Arrays"
                  style={{ width: "100%", padding: "13px 16px", borderRadius: 10, border: "1.5px solid #e2e8f0", fontSize: 15, color: "#1a1a2e", background: "#fafafa" }}
                />
              </div>

              {/* Duration */}
              <div>
                <label style={{ fontSize: 13, fontWeight: 700, color: "#4a5568", display: "block", marginBottom: 8 }}>
                  Duration
                </label>
                <input
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  placeholder="e.g. 15 min"
                  style={{ width: "100%", padding: "13px 16px", borderRadius: 10, border: "1.5px solid #e2e8f0", fontSize: 15, color: "#1a1a2e", background: "#fafafa" }}
                />
              </div>

              {/* Content */}
              <div>
                <label style={{ fontSize: 13, fontWeight: 700, color: "#4a5568", display: "block", marginBottom: 8 }}>
                  Lesson Content
                </label>
                <textarea
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  rows={8}
                  placeholder="Write the lesson content here. Students will read this while taking the course."
                  style={{ width: "100%", padding: "13px 16px", borderRadius: 10, border: "1.5px solid #e2e8f0", fontSize: 15, color: "#1a1a2e", background: "#fafafa", resize: "vertical", fontFamily: "inherit", lineHeight: 1.7 }}
                />
              </div>

              <div style={{ display: "flex", gap: 12 }}>
                <button type="submit"
                  style={{ flex: 1, padding: "15px", background: "linear-gradient(135deg,#6C63FF,#4f46e5)", color: "#fff", border: "none", borderRadius: 12, fontSize: 15, fontWeight: 700, cursor: "pointer", boxShadow: "0 4px 16px rgba(108,99,255,0.3)" }}>
                  + Add Lesson
                </button>
                <button type="button" onClick={() => navigate("/instructor/dashboard")}
                  style={{ padding: "15px 24px", border: "1.5px solid #e2e8f0", background: "#fff", color: "#718096", borderRadius: 12, fontSize: 15, fontWeight: 600, cursor: "pointer" }}>
                  Done
                </button>
              </div>
            </form>
          </div>

          {/* Existing lessons */}
          <div style={{ width: 300, background: "#fff", borderRadius: 20, padding: 28, boxShadow: "0 4px 24px rgba(0,0,0,0.06)" }}>
            <h3 style={{ fontSize: 15, fontWeight: 700, color: "#1a1a2e", marginBottom: 18 }}>
              📖 Current Lessons ({lessons.length})
            </h3>
            {lessons.length === 0 ? (
              <div style={{ textAlign: "center", padding: "24px 0", color: "#94a3b8", fontSize: 14 }}>
                No lessons yet.<br />Add your first one!
              </div>
            ) : (
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                {lessons.map((l) => (
                  <div key={l.id} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", background: "#f8f9fe", borderRadius: 10, border: "1px solid #f0f4f8" }}>
                    <span style={{ width: 24, height: 24, borderRadius: "50%", background: "#6C63FF", color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 11, fontWeight: 700, flexShrink: 0 }}>
                      {l.orderNumber}
                    </span>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 13, fontWeight: 600, color: "#1a1a2e", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{l.title}</div>
                      {l.duration && <div style={{ fontSize: 11, color: "#94a3b8", marginTop: 1 }}>⏱ {l.duration}</div>}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AddLessonPage;