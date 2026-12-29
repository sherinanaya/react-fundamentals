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
    department: "Electronics"
  },
  {
    id: 3,
    name: "Jerry Hilfiger",
    rollNumber: "103",
    department: "Mechanical"
  },
  {
    id: 4,
    name: "Sruthi",
    rollNumber: "104",
    department: "Information Tech"
  },
  {
    id: 5,
    name: "Prejvin",
    rollNumber: "105",
    department: "Civil"
  }
];

// 2. Reusable StudentCard component
function StudentCard({ student }) {

  // Generate student initials from name
  const initials = student.name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  return (
    <div className="student-card">

      <div className="student-avatar"> {initials} </div>

      <div className="student-details">

        <h3>{student.name}</h3>

        <span className="student-department">
          {student.department}
        </span>

        <p>ID: {student.rollNumber}</p>

      </div>

    </div>
  );
}

// 3. Main Task component
function StudentTask() {
  return (
    <div className="student-container">

      <h3>Student List ({students.length})</h3>

      {/* 4. Conditional rendering */}
      {students.length === 0 ? (

        <div className="empty-message">
          <p>If the array is empty</p>
          <h3>No students found</h3>
        </div>

      ) : (

        <div className="student-list">

          {/* 5. Dynamically render students using map() */}
          {students.map((student) => (
            <StudentCard
              key={student.id}
              student={student}
            />
          ))}

        </div>

      )}

    </div>
  );
}

export default StudentTask;
