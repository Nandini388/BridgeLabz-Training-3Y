import React from "react";

export default function StudentDetails({ student, onBack }) {
  return (
    <section className="panel details-panel">
      <h2>Student Result Details</h2>
      <dl>
        <div><dt>Name</dt><dd>{student.name}</dd></div>
        <div><dt>Section</dt><dd>{student.section}</dd></div>
        <div><dt>Marks</dt><dd>{student.marks} / 100</dd></div>
        <div><dt>Grade</dt><dd>{student.grade}</dd></div>
        <div><dt>Student ID</dt><dd>{student.id}</dd></div>
      </dl>
      <button onClick={onBack}>Back to Students</button>
    </section>
  );
}
