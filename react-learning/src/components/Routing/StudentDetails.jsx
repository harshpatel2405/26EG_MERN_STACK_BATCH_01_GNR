import React from "react";
import { Link, useParams } from "react-router-dom";

const StudentDetails = () => {
  const { id } = useParams();

  const students = [
    { id: 101, name: "Rahul", course: "Python" },
    { id: 102, name: "Amit", course: "Java" },
    { id: 103, name: "Priya", course: "React JS" },
    { id: 104, name: "Neha", course: "C++" },
    { id: 105, name: "Karan", course: "Web Development" },
  ];

  const student = students.find((s) => s.id === Number(id));

  return (
    <div>
      <h1>Student Details</h1>

      {student ? (
        <div>
          <h3>Student ID: {student.id}</h3>
          <h3>Name: {student.name}</h3>
          <h3>Course: {student.course}</h3>
        </div>
      ) : (
        <h3>Student Not Found!</h3>
      )}

      <br />

      <Link to="/dashboard/students">Back to Student List</Link>
    </div>
  );
};

export default StudentDetails;
