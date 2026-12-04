import React, { useState } from "react";

const UseStateDemo2 = () => {
  //   let count = 0;

  const [count, setCount] = useState(0);

  const increaseCount = () => {
    // count++;
    setCount(count + 1);
    console.log("Count increased : " + count);
  };
  return (
    <div>
      <h1>Count : {count}</h1>
      <button onClick={increaseCount}>Increase</button>
      <button onClick={() => setCount(count - 1)}>Decrease</button>
      <button onClick={() => setCount(0)}>Reset to 0</button>
    </div>
  );
};

export default UseStateDemo2;
