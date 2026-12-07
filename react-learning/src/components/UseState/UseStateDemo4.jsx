import React, { useState } from "react";

const UseStateDemo4 = () => {
  const [name, setName] = useState("Shyam");

  function changeName() {
    // setName("Krishna")

    const newName = prompt("Enter a new name");
    setName(newName);
  }

  return (
    <div>
      <h1>Use State Demo 4</h1>

      <h2>Name : {name}</h2>
      <button onClick={changeName}>Click to change Name</button>
    </div>
  );
};

export default UseStateDemo4;
