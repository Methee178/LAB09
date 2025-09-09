<div style={{
  maxWidth: "800px",
  margin: "2rem auto",
  padding: "2rem",
  fontFamily: "sans-serif",
  display: "flex",
  flexDirection: "column",
  gap: "1.5rem",
  color: "#fff",
}}>
  <h1 style={{ fontSize: "2rem", fontWeight: "bold", textAlign: "center", color: "#60a5fa" }}>
    ระบบจัดการรายวิชา
  </h1>

  <section style={{ padding: "1rem", backgroundColor: "#1f2937", borderRadius: "12px", boxShadow: "0 4px 6px rgba(0,0,0,0.3)" }}>
    <h2 style={{ fontWeight: "bold", marginBottom: "0.5rem" }}>เพิ่มรายวิชา</h2>
    <CourseForm />
  </section>

  <section style={{ padding: "1rem", backgroundColor: "#374151", borderRadius: "12px", boxShadow: "0 4px 6px rgba(0,0,0,0.3)" }}>
    <CourseList />
  </section>

  <section style={{ padding: "1rem", backgroundColor: "#374151", borderRadius: "12px", boxShadow: "0 4px 6px rgba(0,0,0,0.3)" }}>
    <CourseDrop />
  </section>

  <section style={{ padding: "1rem", backgroundColor: "#1f2937", borderRadius: "12px", boxShadow: "0 4px 6px rgba(0,0,0,0.3)", textAlign: "center" }}>
    <CourseGPA />
  </section>
</div>
