// * Passing Functions as Props
import React from "react";

const PropsDemo8 = (props) => {
  return (
    <div>
      {/* {props.functionPassed()} */}

      <button onClick={props.functionPassed}>Call Function Name</button>
    </div>
  );
};

export default PropsDemo8;
