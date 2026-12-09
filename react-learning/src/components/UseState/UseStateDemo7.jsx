import React, { useState } from "react";

const UseStateDemo7 = () => {
  const [student, setStudent] = useState({
    name: "Shiva",
    age: 22,
    rollNo: 11,
    subjects: "Maths",
  });

  function updateName() {
    let newName = prompt("Enter new Name : ");
    setStudent({ ...student, name: newName });
    console.log(student)
  }

  function addMarks() {
    let marks = prompt("Enter marks for " + student.subjects + " : ");
    setStudent({ ...student, marks : marks});
    console.log(student)
  }

  function deleteAge()
  {
    let newStudent = {...student};
    delete newStudent["age"]
    setStudent(newStudent)
    console.log(student)
  }

  return (
    <div style={{ marginLeft: "10px" }}>
      <h2>Object Details and CRUD</h2>

      <h3>Name : {student.name}</h3>
      <h3>Age : {student.age}</h3>
      <h3>Roll Number : {student.rollNo}</h3>
      <h3>Subject : {student.subjects}</h3>
     {student.marks && <h3>Marks : {student.marks}</h3>
}
      <button onClick={updateName} class="btn btn-success">
        Update Name
      </button>
      <button onClick={addMarks} class="btn btn-danger">
        Add Marks
      </button>
      <button onClick={deleteAge} class="btn btn-warning">Delete Age</button>
    </div>
  );
};

export default UseStateDemo7;
