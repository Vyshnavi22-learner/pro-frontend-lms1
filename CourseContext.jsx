import { createContext, useContext, useState, useEffect } from "react";
import { SEED_LESSONS } from "../data/mockData";

const CourseContext = createContext();

const STORAGE_KEY = "lp_instructor_courses";

const CATEGORY_DEFAULTS = {
  Programming:    { emoji: "💻", coverColor: "linear-gradient(135deg,#3b82f6,#1d4ed8)" },
  Design:         { emoji: "🎨", coverColor: "linear-gradient(135deg,#ec4899,#9333ea)" },
  "Data Science": { emoji: "📊", coverColor: "linear-gradient(135deg,#10b981,#059669)" },
  Business:       { emoji: "💼", coverColor: "linear-gradient(135deg,#6366f1,#4f46e5)" },
  Marketing:      { emoji: "📱", coverColor: "linear-gradient(135deg,#f59e0b,#d97706)" },
  Music:          { emoji: "🎵", coverColor: "linear-gradient(135deg,#8b5cf6,#7c3aed)" },
};
const DEFAULT = { emoji: "📚", coverColor: "linear-gradient(135deg,#6C63FF,#4f46e5)" };

function loadCourses() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveCourses(courses) {
  const stripped = courses.map(c => ({
    ...c,
    image: c.image && c.image.startsWith("data:") ? null : (c.image || null),
  }));
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(stripped));
  } catch {
    try {
      const minimal = stripped.map(({ image, ...rest }) => rest);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(minimal));
    } catch {
      try {
        localStorage.removeItem(STORAGE_KEY);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(stripped));
      } catch {
        console.warn("LearnPath: localStorage full, instructor courses not persisted.");
      }
    }
  }
}

// ─── Attach SEED_LESSONS to MOCK_COURSES ──────────────────────────────────────
// Called once when the context loads. Each lesson gets an id and orderNumber
// so LessonViewerPage can render them correctly.
export function withSeedLessons(courses) {
  return courses.map(course => {
    const raw = SEED_LESSONS[course.id];
    if (!raw || raw.length === 0) return course;
    const lessons = raw.map((l, i) => ({
      id:          `${course.id}-${i + 1}`,
      orderNumber: i + 1,
      title:       l.title,
      duration:    l.duration,
      content:     l.content,
    }));
    return { ...course, lessons, lessonCount: lessons.length };
  });
}

export function CourseProvider({ children }) {
  const [instructorCourses, setInstructorCourses] = useState(loadCourses);

  useEffect(() => {
    saveCourses(instructorCourses);
  }, [instructorCourses]);

  const addCourse = (course) => {
    const defaults = CATEGORY_DEFAULTS[course.category] || DEFAULT;
    const newCourse = {
      ...course,
      id:             Date.now(),
      status:         "APPROVED",
      rating:         0,
      enrolledCount:  0,
      lessonCount:    0,
      lessons:        [],
      emoji:          course.emoji      || defaults.emoji,
      coverColor:     course.coverColor || defaults.coverColor,
      instructorName: course.instructor || "Instructor",
      createdAt:      new Date().toISOString(),
    };
    setInstructorCourses(prev => [newCourse, ...prev]);
  };

  const updateCourse = (id, updates) => {
    setInstructorCourses(prev =>
      prev.map(c => c.id === id ? { ...c, ...updates } : c)
    );
  };

  const updateCourseLessons = (courseId, lessons) => {
    setInstructorCourses(prev =>
      prev.map(c =>
        c.id === courseId
          ? { ...c, lessons, lessonCount: lessons.length }
          : c
      )
    );
  };

  const clearAllCourses = () => {
    setInstructorCourses([]);
    localStorage.removeItem(STORAGE_KEY);
  };

  const visibleInstructorCourses = instructorCourses.filter(
    c => c.status !== "REJECTED"
  );

  return (
    <CourseContext.Provider value={{
      instructorCourses,
      visibleInstructorCourses,
      addCourse,
      updateCourse,
      updateCourseLessons,
      clearAllCourses,
    }}>
      {children}
    </CourseContext.Provider>
  );
}

export const useCourses = () => useContext(CourseContext);
