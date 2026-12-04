import React from "react";
import { Link, Outlet } from "react-router-dom";

const Students = () => {
  const students = [
    { id: 101, name: "Rahul", course: "Python" },
    { id: 102, name: "Amit", course: "Java" },
    { id: 103, name: "Priya", course: "React JS" },
    { id: 104, name: "Neha", course: "C++" },
    { id: 105, name: "Karan", course: "Web Development" },
  ];

  return (
    <div>
      <h2>Student Demo Page</h2>

      <h3>Student List</h3>

      <table border="1" cellPadding="10" cellSpacing="0">
        <thead>
          <tr>
            <th>Student ID</th>
            <th>Name</th>
            <th>Course</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.id}</td>

              <td>{student.name}</td>

              <td>{student.course}</td>

              <td>
                <Link to={`/dashboard/students/details/${student.id}`}>View Details</Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <hr />

      <Outlet />
    </div>
  );
};

export default Students;
