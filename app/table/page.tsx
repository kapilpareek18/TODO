export default function Table() {
  const students = [
    {
      id: 1,
      name: "Kapil",
      course: "React",
      city: "Jodhpur",
    },
    {
      id: 2,
      name: "Rahul",
      course: "Next.js",
      city: "Jaipur",
    },
    {
      id: 3,
      name: "Aman",
      course: "Node.js",
      city: "Delhi",
    },
  ];

  return (
    <div className="tableContainer">
      <h1>Student Table</h1>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Course</th>
            <th>City</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.name}</td>
              <td>{student.course}</td>
              <td>{student.city}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}