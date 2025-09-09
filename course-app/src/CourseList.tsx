import React from "react";
import { useCourseStore } from "./CourseStore"; // ต้องตรงกับชื่อไฟล์จริง
import DropButton from "./DropButton";

export default function CourseList() {
  const courses = useCourseStore((s) => s.courses);

  return (
    <div className="mt-4">
      <h2 className="text-xl font-bold mb-2">รายวิชาที่ลงทะเบียน</h2>
      {courses.length === 0 ? (
        <p>ยังไม่มีรายวิชา</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full border">
            <thead>
              <tr className="bg-gray-100">
                <th className="p-2 border">รหัส</th>
                <th className="p-2 border">ชื่อไทย</th>
                <th className="p-2 border">ชื่ออังกฤษ</th>
                <th className="p-2 border">หน่วยกิต</th>
                <th className="p-2 border">ผู้สอน</th>
                <th className="p-2 border">เกรด</th>
                <th className="p-2 border">Actions</th>
              </tr>
            </thead>
            <tbody>
              {courses.map((c) => (
                <tr key={c.id}>
                  <td className="p-2 border">{c.code}</td>
                  <td className="p-2 border">{c.nameTh}</td>
                  <td className="p-2 border">{c.nameEn}</td>
                  <td className="p-2 border text-center">{c.credit}</td>
                  <td className="p-2 border">{c.instructor}</td>
                  <td className="p-2 border text-center">{c.grade}</td>
                  <td className="p-2 border text-center">
                    <DropButton id={c.id} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
