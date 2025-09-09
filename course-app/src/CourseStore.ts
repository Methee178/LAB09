import { create } from "zustand";

const gradePoint = (grade: string): number | null => {
  switch (grade) {
    case "A": return 4;
    case "B+": return 3.5;
    case "B": return 3;
    case "C+": return 2.5;
    case "C": return 2;
    case "D": return 1;
    case "F": return 0;
    default: return null; // W, P, NP -> ไม่นับใน GPA
  }
};

interface Course {
  id: string;
  code: string;
  nameTh: string;
  nameEn: string;
  credit: number;
  instructor: string;
  grade: string;
}

interface CourseState {
  courses: Course[];
  droppedCourses: Course[];
  addCourse: (course: Course) => void;
  dropCourse: (id: string) => void;
  restoreCourse: (id: string) => void;
  calcGPA: () => number;
  totalCredits: () => number;
}

export const useCourseStore = create<CourseState>((set, get) => ({
  courses: [],
  droppedCourses: [],

  addCourse: (course) =>
    set((state) => ({
      courses: state.courses.some((c) => c.id === course.id)
        ? state.courses.map((c) => (c.id === course.id ? course : c))
        : [...state.courses, course],
    })),

  dropCourse: (id) =>
    set((state) => {
      const target = state.courses.find((c) => c.id === id);
      if (!target) return state;
      return {
        courses: state.courses.filter((c) => c.id !== id),
        droppedCourses: [...state.droppedCourses, { ...target, grade: "W" }],
      };
    }),

  restoreCourse: (id) =>
    set((state) => {
      const target = state.droppedCourses.find((c) => c.id === id);
      if (!target) return state;
      return {
        courses: [...state.courses, { ...target }],
        droppedCourses: state.droppedCourses.filter((c) => c.id !== id),
      };
    }),

  calcGPA: () => {
    const { courses } = get();
    const { points, credits } = courses.reduce<{ points: number; credits: number }>(
      (acc, c) => {
        const gp = gradePoint(c.grade);
        if (gp === null) return acc;
        acc.points += gp * c.credit;
        acc.credits += c.credit;
        return acc;
      },
      { points: 0, credits: 0 }
    );
    return credits === 0 ? 0 : points / credits;
  },

  totalCredits: () => get().courses.reduce((sum, c) => sum + c.credit, 0),
}));
