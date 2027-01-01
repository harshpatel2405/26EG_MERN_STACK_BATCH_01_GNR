import React, { useState } from "react";

const EventDemo4 = () => {
  const [age, setAge] = useState();
  const [city, setCity] = useState("");
  const [mobile, setMobile] = useState();

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(e);
    // console.log(age, city, mobile);

    const newObj = {
      city: city,
      mobile: mobile,
      age: age,
    };
    console.log(newObj)
  };

  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label>Enter a number : </label>
        <input type="number" onChange={(e) => setMobile(e.target.value)} />

        <br />
        <label>Enter a City : </label>
        <input type="text" onChange={(e) => setCity(e.target.value)} />

        <br />
        <label>Enter age : </label>
        <input type="number" onChange={(e) => setAge(e.target.value)} />

        <br />
        <input type="submit" className="btn btn-primary" />
      </form>
    </div>
  );
};

export default EventDemo4;
