import React from "react";
import PropsDemo9 from "./PropsDemo9";

const PropsDemo10Parent = () => {
  // function receiveMessage(message) {
  //   console.log("Message from child : " + message);
  // }

  function printTotal(total)
  {
    console.log(total)
  }
  

  return (
    <div>
      <h1>Child -to- Parent Communication</h1>
      {/* <PropsDemo9 sendData={receiveMessage} /> */}

      <PropsDemo9 calculate={printTotal}/>
    </div>
  );
};

export default PropsDemo10Parent;
