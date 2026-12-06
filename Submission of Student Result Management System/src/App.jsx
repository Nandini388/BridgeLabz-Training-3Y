import React, { useState } from "react";
import StudentList from "./components/StudentList";
import StudentForm from "./components/StudentForm";
import StudentDetails from "./components/StudentDetails";
import { getStudents, createStudent, updateStudent, removeStudent } from "./services/studentService";
import "./App.css";

export default function App() {
  const [students, setStudents] = useState([]);
  const [screen, setScreen] = useState("list");
  const [editingStudent, setEditingStudent] = useState(null);
  const [selectedStudent, setSelectedStudent] = useState(null);
  const [message, setMessage] = useState("");

  async function handleLoadStudents() {
    try {
      const loadedStudents = await getStudents();
      setStudents(loadedStudents);
      setMessage("Loaded " + loadedStudents.length + " student(s).");
    } catch (error) {
      setMessage("Could not load students. Is JSON Server running on port 3001?");
    }
  }

  function handleAddStudent() {
    setEditingStudent(null);
    setMessage("");
    setScreen("form");
  }

  function handleEditStudent(student) {
    setEditingStudent(student);
    setMessage("");
    setScreen("form");
  }

  async function handleSaveStudent(studentData) {
    try {
      if (editingStudent) {
        await updateStudent(editingStudent.id, studentData);
        alert("Student updated. Click Load Students to refresh the list.");
      } else {
        await createStudent(studentData);
        alert("Student added. Click Load Students to refresh the list.");
      }
      setEditingStudent(null);
      setMessage("Changes saved. Click Load Students to fetch the latest records.");
      setScreen("list");
    } catch (error) {
      setMessage("Could not save the student. Check that JSON Server is running.");
    }
  }

  async function handleDeleteStudent(student) {
    const confirmed = window.confirm("Delete " + student.name + "?");
    if (!confirmed) return;

    try {
      await removeStudent(student.id);
      alert("Student deleted. Click Load Students to refresh the list.");
      setMessage("Student deleted. Click Load Students to fetch the latest records.");
    } catch (error) {
      setMessage("Could not delete the student. Check that JSON Server is running.");
    }
  }

  function handleViewDetails(student) {
    setSelectedStudent(student);
    setScreen("details");
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <p className="eyebrow">STUDENT RECORDS</p>
        <h1>Student Result Manager</h1>
        <p>Add, view, edit, and delete student results.</p>
      </header>

      <main>
        {screen === "list" && (
          <StudentList
            students={students}
            message={message}
            onLoad={handleLoadStudents}
            onAdd={handleAddStudent}
            onEdit={handleEditStudent}
            onDelete={handleDeleteStudent}
            onView={handleViewDetails}
          />
        )}

        {screen === "form" && (
          <StudentForm
            student={editingStudent}
            onSubmit={handleSaveStudent}
            onCancel={() => { setEditingStudent(null); setScreen("list"); }}
          />
        )}

        {screen === "details" && selectedStudent && (
          <StudentDetails student={selectedStudent} onBack={() => setScreen("list")} />
        )}
      </main>

      <footer className="app-footer">
        <p>Load Students manually to fetch the latest database records.</p>
      </footer>
    </div>
  );
}
