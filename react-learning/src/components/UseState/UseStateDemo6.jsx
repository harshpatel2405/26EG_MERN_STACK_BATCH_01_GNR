import React, { useState } from "react";

const UseStateDemo6 = () => {
  const [num, setNum] = useState([11, 12]);

  function addData() {
    let newData = prompt("Enter a number : ");
    setNum([...num, newData]);
  }

  function deleteData() {
    let newData = prompt("Enter a number to be deleted : ");
    setNum(num.filter((n) => n != newData));
  }

  function updateData() {
    let newData = prompt("Enter a number to be updated : ");
    let newValue = prompt("Enter a new value: ");
    setNum(num.map((n) => (n == newData ? newValue : n)));
  }

  return (
    <div
      style={{
        width: "350px",
        margin: "100px auto",
        padding: "20px",
        backgroundColor: "#f2f2f2",
        border: "1px solid gray",
        borderRadius: "10px",
        textAlign: "center",
        fontFamily: "Arial",
      }}
    >
      <h2 style={{ color: "darkblue" }}>Array Operations</h2>

      <button
        onClick={addData}
        style={{
          padding: "10px 15px",
          margin: "5px",
          backgroundColor: "green",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Add Data
      </button>

      <button
        onClick={deleteData}
        style={{
          padding: "10px 15px",
          margin: "5px",
          backgroundColor: "red",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Delete Data
      </button>
      <button
        onClick={updateData}
        style={{
          padding: "10px 15px",
          margin: "5px",
          backgroundColor: "red",
          color: "white",
          border: "none",
          borderRadius: "5px",
          cursor: "pointer",
        }}
      >
        Update Data
      </button>

      <h3>Array Elements</h3>

      {num.length > 0 ? (
        <ul style={{ padding: "0", listStyle: "none" }}>
          {num.map((n, index) => {
            return (
              <li
                key={index}
                style={{
                  backgroundColor: "white",
                  padding: "10px",
                  margin: "8px",
                  border: "1px solid lightgray",
                  borderRadius: "5px",
                }}
              >
                {n}
              </li>
            );
          })}
        </ul>
      ) : (
        <p style={{ color: "red" }}>No data to display</p>
      )}
    </div>
  );
};

export default UseStateDemo6;


// Task : Sum , multiplication , even , odd , 