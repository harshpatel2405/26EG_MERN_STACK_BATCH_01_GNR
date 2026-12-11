import React, { useState } from "react";

const UseStateDemo11 = () => {
  function getData() {
    alert("this is a demo message");
  }

  function setdata() {
    alert("this is set data function");
  }

  const [func, setFunc] = useState(() => getData);
  return (
    <div>
      <h1>Function as State (display and update)</h1>

      <button onClick={func}>Click to call function</button>
      <button onClick={() => setFunc(() => setdata)}>Click to update setData</button>
      <button onClick={() => setFunc(() => getData)}>Click to update Getdata</button>
    </div>
  );
};

export default UseStateDemo11;
