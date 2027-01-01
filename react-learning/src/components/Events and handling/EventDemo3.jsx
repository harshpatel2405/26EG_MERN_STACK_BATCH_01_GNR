import React, { useState } from "react";

const EventDemo3 = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    // console.log(e);
    // console.log(e.target);
    // console.log(e.target.value);
    console.log(e.target.name);
    console.log(name , email)
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label>Enter name : </label>
        <input type="text" onChange={(e)=>setName(e.target.value)}/>

        <br />
        <label>Enter Email : </label>
        <input type="email" onChange={(e)=>setEmail(e.target.value)}/>

        <input type="submit"></input>
      </form>
    </div>
  );
};

export default EventDemo3;
