import React, { useState } from "react";
import { useCourseStore, type Course, type Grade } from "./courseStore";

const defaultForm: Course = {
  id: "",
  code: "",
  nameTh: "",
  nameEn: "",
  credit: 3,
  instructor: "",
  grade: "A",
};

const grades: Grade[] = ["A", "B+", "B", "C+", "C", "D", "F", "P", "NP", "W"];

export default function CourseForm() {
  const [form, setForm] = useState<Course>(defaultForm);
  const courses = useCourseStore((s) => s.courses);
  const addCourse = useCourseStore((s) => s.addCourse);

  const onChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: name === "credit" ? Number(value) : value,
    }));
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.id || !form.code || !form.nameTh || !form.nameEn || !form.instructor) {
      alert("กรอกข้อมูลให้ครบก่อนจ้า");
      return;
    }

    if (form.credit <= 0) {
      alert("หน่วยกิตต้องมากกว่า 0");
      return;
    }

    const exists = courses.some((c) => c.id === form.id);
    if (exists && !confirm(`มีรหัส ${form.id} อยู่แล้ว ต้องการแทนที่ไหม?`)) {
      return;
    }

    addCourse(form);
    setForm(defaultForm);
  };

  return (
    <form
      onSubmit={onSubmit}
      className="p-4 border rounded-xl shadow grid gap-2"
    >
      <h2 className="text-xl font-bold">เพิ่มรายวิชา</h2>

      <input
        name="id"
        placeholder="ID (Primary key)"
        value={form.id}
        onChange={onChange}
        className="border p-2 rounded"
      />
      <input
        name="code"
        placeholder="รหัสวิชา"
        value={form.code}
        onChange={onChange}
        className="border p-2 rounded"
      />
      <input
        name="nameTh"
        placeholder="ชื่อวิชา (ไทย)"
        value={form.nameTh}
        onChange={onChange}
        className="border p-2 rounded"
      />
      <input
        name="nameEn"
        placeholder="ชื่อวิชา (อังกฤษ)"
        value={form.nameEn}
        onChange={onChange}
        className="border p-2 rounded"
      />
      <input
        type="number"
        name="credit"
        placeholder="หน่วยกิต"
        value={form.credit}
        onChange={onChange}
        className="border p-2 rounded"
      />
      <input
        name="instructor"
        placeholder="อาจารย์ผู้สอน"
        value={form.instructor}
        onChange={onChange}
        className="border p-2 rounded"
      />
      <select
        name="grade"
        value={form.grade}
        onChange={onChange}
        className="border p-2 rounded"
      >
        {grades.map((g) => (
          <option key={g} value={g}>
            {g}
          </option>
        ))}
      </select>

      <button
        type="submit"
        className="px-3 py-2 bg-black text-white rounded"
      >
        เพิ่ม
      </button>
    </form>
  );
}
