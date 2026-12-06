import React, { useState } from "react";

export default function StudentForm({ student, onSubmit, onCancel }) {
  // The form owns its field state with useState, as requested.
  const [name, setName] = useState(student ? student.name : "");
  const [section, setSection] = useState(student ? student.section : "");
  const [marks, setMarks] = useState(student ? String(student.marks) : "");
  const [grade, setGrade] = useState(student ? student.grade : "");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    const numericMarks = Number(marks);
    if (!name.trim() || !section.trim() || marks === "" || !grade.trim()) {
      setError("Please complete every field.");
      return;
    }
    if (!Number.isFinite(numericMarks) || numericMarks < 0 || numericMarks > 100) {
      setError("Marks must be a number from 0 to 100.");
      return;
    }

    onSubmit({
      name: name.trim(),
      section: section.trim(),
      marks: numericMarks,
      grade: grade.trim().toUpperCase()
    });
  }

  return (
    <section className="panel form-panel">
      <h2>{student ? "Edit Student" : "Add Student"}</h2>
      <form onSubmit={handleSubmit}>
        <label htmlFor="student-name">Name</label>
        <input id="student-name" value={name} onChange={(event) => setName(event.target.value)} />

        <label htmlFor="student-section">Section</label>
        <input id="student-section" value={section} onChange={(event) => setSection(event.target.value)} />

        <label htmlFor="student-marks">Marks (0–100)</label>
        <input id="student-marks" type="number" min="0" max="100" value={marks} onChange={(event) => setMarks(event.target.value)} />

        <label htmlFor="student-grade">Grade</label>
        <input id="student-grade" value={grade} onChange={(event) => setGrade(event.target.value)} placeholder="e.g. A" />

        {error && <p className="error" role="alert">{error}</p>}
        <div className="toolbar">
          <button type="submit">{student ? "Save Changes" : "Save Student"}</button>
          <button type="button" className="secondary" onClick={onCancel}>Cancel</button>
        </div>
      </form>
    </section>
  );
}
