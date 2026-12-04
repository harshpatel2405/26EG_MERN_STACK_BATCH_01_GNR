import React from "react";

const UseStateDemo1 = () => {
  let count = 0;

  const increaseCount = () => {
    count++;
    console.log("Count increased : " + count )
  };
  return (
    <div>
      <h1>Count : {count}</h1>
      <button onClick={increaseCount}>Increase</button>
    </div>
  );
};

export default UseStateDemo1;
