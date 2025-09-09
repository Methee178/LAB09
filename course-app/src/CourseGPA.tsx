import React from "react";
import { useCourseStore } from "./courseStore"; // ต้องตรงกับชื่อไฟล์จริง

export default function CourseGPA() {
  const gpa = useCourseStore((s) => s.calcGPA());
  const credits = useCourseStore((s) => s.totalCredits());

  return (
    <div className="p-4 border rounded-xl mt-4">
      <h2 className="text-xl font-bold">GPA รวม</h2>
      <p className="text-2xl">{gpa.toFixed(2)}</p>
      <p className="opacity-70">หน่วยกิตที่คิดรวม: {credits}</p>
    </div>
  );
}
