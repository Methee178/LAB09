import React from "react";
import { useCourseStore } from "./courseStore"; // ต้องตรงกับชื่อไฟล์จริง

export default function DropButton({ id }: { id: string }) {
  const dropCourse = useCourseStore((s) => s.dropCourse);

  return (
    <button
      className="px-2 py-1 bg-red-600 text-white rounded"
      onClick={() => dropCourse(id)}
    >
      ถอน
    </button>
  );
}
