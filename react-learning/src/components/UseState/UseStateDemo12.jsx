import React, { useState } from "react";

const UseStateDemo12 = () => {
  function setValue() {
    // console.log("Processing .. ");
    // return 100;

    return Math.floor(Math.random() * 100);
  }

  const [data, setData] = useState(setValue());

  return (
    <div>
      <h1>Lazy Initalization</h1>

      <h1>Data : {data}</h1>
    </div>
  );
};

export default UseStateDemo12;
