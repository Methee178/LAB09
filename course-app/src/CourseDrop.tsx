import React from "react";
import { useCourseStore } from "./courseStore"; // ต้องตรงกับชื่อไฟล์จริง: courseStore.ts

export default function CourseDrop() {
  const dropped = useCourseStore((s) => s.droppedCourses);
  const restore = useCourseStore((s) => s.restoreCourse);

  return (
    <div className="mt-4">
      <h2 className="text-xl font-bold mb-2">รายวิชาที่ถอน</h2>
      {dropped.length === 0 ? (
        <p>ยังไม่มีรายวิชาที่ถอน</p>
      ) : (
        <ul className="grid gap-2">
          {dropped.map((c) => (
            <li
              key={c.id}
              className="flex items-center justify-between border p-2 rounded"
            >
              <span>
                <b>{c.code}</b> — {c.nameTh}{" "}
                <span className="opacity-70">({c.grade})</span>
              </span>
              <button
                className="px-2 py-1 border rounded"
                onClick={() => restore(c.id)}
              >
                ยกเลิกถอน
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
