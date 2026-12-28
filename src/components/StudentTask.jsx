// Student data stored in an array
const students = [
  {
    id: 1,
    name: "Sherin Anaya",
    rollNumber: "101",
    department: "Computer Science"
  },
  {
    id: 2,
    name: "Sharon Andrea",
    rollNumber: "102",
    department: "Information Technology"
  },
  {
    id: 3,
    name: "Jerry",
    rollNumber: "103",
    department: "Electronics"
  },
  {
    id: 4,
    name: "Joywyn",
    rollNumber: "104",
    department: "Mechanical"
  }
];

// Reusable student component
function StudentCard({ student }) {
  return (
    <div className="student-card">

      <h3>{student.name}</h3>

      <p>Roll Number: {student.rollNumber}</p>

      <p>Department: {student.department}</p>

    </div>
  );
}

// Main Task component
function StudentTask() {
  return (
    <div className="student-list">

      {students.map((student) => (
        <StudentCard
          key={student.id}
          student={student}
        />
      ))}

    </div>
  );
}

export default StudentTask;