import React, { useState } from "react";

const UseStateDemo9 = () => {
  const [student, setStudent] = useState({
    name: "Rahul",
    age: 20,
    address: {
      city: "Ahmedabad",
      state: "Gujarat",
    },
    subjects: ["Maths", "Science", "English"],
  });

  function changeCity() {
    let newCityname = prompt("Enter new City name : ");
    setStudent({
      ...student,
      address: { ...student.address, city: newCityname.toUpperCase() },
    });
  }

  function changeSubject() {
    let newSubjectName = prompt("Enter subject you want to update : ");
    let newValue = prompt("Enter updated Subject : ");
    setStudent({...student , subjects:student.subjects.map((subject) =>
        subject.toLowerCase() == newSubjectName.toLowerCase()
          ? newValue
          : subject,
      )
    });
    console.log(student)
  }

  return (
    <div>
      <h2>Nested Use State Updated</h2>
      <h3>Name : {student.name}</h3>
      <h3>Age : {student.age}</h3>
      <h3>Address.city : {student.address.city}</h3>
      <h3>Address.State : {student.address.state}</h3>
      <h3>
        Subjects :
        {student.subjects.map((subject) => (
          <span> {subject} </span>
        ))}
      </h3>

      <button onClick={changeCity} className="btn btn-info">
        Change City Name
      </button>
      <button onClick={changeSubject} className="btn btn-info">
        Change Subject Name
      </button>
    </div>
  );
};

export default UseStateDemo9;
