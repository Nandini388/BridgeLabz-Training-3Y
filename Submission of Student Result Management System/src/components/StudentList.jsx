import React from "react";

export default function StudentList({ students, onLoad, onAdd, onEdit, onDelete, onView, message }) {
  return (
    <section className="panel">
      <div className="toolbar">
        <button onClick={onLoad}>Load Students</button>
        <button className="secondary" onClick={onAdd}>Add Student</button>
      </div>
      {message && <p className="message" role="status">{message}</p>}
      {students.length === 0 ? (
        <p>No students loaded yet. Click Load Students to fetch records from JSON Server.</p>
      ) : (
        <div className="table-wrap">
          <table>
            <thead><tr><th>Name</th><th>Section</th><th>Marks</th><th>Grade</th><th>Actions</th></tr></thead>
            <tbody>
              {students.map((student) => (
                <tr key={student.id}>
                  <td>{student.name}</td><td>{student.section}</td><td>{student.marks}</td><td>{student.grade}</td>
                  <td className="actions">
                    <button className="small" onClick={() => onView(student)}>View Details</button>
                    <button className="small secondary" onClick={() => onEdit(student)}>Edit</button>
                    <button className="small danger" onClick={() => onDelete(student)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
