"use strict";

// Grade bands used here: A = 90+, B = 80–89, C = 70–79, F = below 70.
class Student {
  constructor(name, marks) {
    this.name = name;
    this.marks = marks;
  }

  calculateAverage() {
    if (this.marks.length === 0) {
      throw new Error("A student must have at least one mark.");
    }
    const total = this.marks.reduce((sum, mark) => sum + mark, 0);
    return total / this.marks.length;
  }

  getGrade() {
    const average = this.calculateAverage();
    if (average >= 90) return "A";
    if (average >= 80) return "B";
    if (average >= 70) return "C";
    return "F";
  }
}

const students = [
  new Student("Aarav", [92, 88, 95]),
  new Student("Diya", [81, 78, 84]),
  new Student("Kabir", [65, 72, 68])
];

students.forEach((student) => {
  console.log(
    `${student.name}: average ${student.calculateAverage().toFixed(2)}, grade ${student.getGrade()}`
  );
});
