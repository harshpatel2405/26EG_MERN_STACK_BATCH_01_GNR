import React, { useState } from "react";

const EventDemo1 = () => {
  const [name, setname] = useState("");

  function getData(e) {
    console.log(e);
    console.log(e.target);
    console.log(e.target.value);
    console.log(e.type);
  }

  function handleChange(e) {
    setname(e.target.value);
    console.log(e);
    console.log(e.target);
    console.log(e.target.value);
    console.log(e.type);
  }

  return (
    <div>
      <button onClick={getData}>Get data</button>

      <h1>Name : {name}</h1>
      <input type="text" placeholder="Enter name" onChange={handleChange} />
    </div>
  );
};

export default EventDemo1;
