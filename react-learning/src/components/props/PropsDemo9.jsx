import React from "react";

const PropsDemo9 = (props) => {
  // * props cannot be updated
  //   props.name = "Shyam";
  //   console.log(props.name);

  // function sendMessage() {
  //   props.sendData("Hello World");
  // }

  function calculateTotal() {
    let price = 500;
    let quantity = 2;

    let total = price * quantity;

    props.calculate(total);
  }

  return (
    <div>
      <h1>Child Component</h1>

      <h2>Price : 500</h2>
      <h2>Quantity : 2</h2>
      {/* <button onClick={sendMessage}>Send Message to Parent</button> */}

      <button onClick={calculateTotal}>Get Total</button>
    </div>
  );
};

export default PropsDemo9;
