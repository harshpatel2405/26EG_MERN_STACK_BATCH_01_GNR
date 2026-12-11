import React, { useState } from "react";

const UseStateDemo10 = () => {
  const [count, setCount] = useState(0);

  function increaseCount() {
    // setCount(count + 1);
    // setCount(count + 1);
    // setCount(count + 1);

    setCount((prev)=>prev+1)
    setCount((prev)=>prev+1)
    setCount((prev)=>prev+1)
  }

  return (
    <div>
      <h1>Functional State Update</h1>

      <h2>Count : {count}</h2>
      <button onClick={increaseCount}>Click to Increase Count</button>
    </div>
  );
};

export default UseStateDemo10;
