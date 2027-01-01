import React, { useState } from "react";
import { useForm } from "react-hook-form";

const FormDemo1 = () => {
  const { register, handleSubmit } = useForm();
  const [show, setShow] = useState(false);
  const [data, setData] = useState({});

  const onSubmit = (data) => {
    console.log(data);
    setShow(true);
    setData(data);
  };

  return (
    <div>
      <h3>Form Demo 1</h3>
      <form onSubmit={handleSubmit(onSubmit)}>
        {/* name - text */}
        <label>Enter name : </label>
        <input type="text" {...register("username")} />
        <br />
        {/* age - number */}
        <label>Enter age : </label>
        <input type="number" {...register("age")} />
        <br />
        {/* Skills - check box*/}
        <label>Select Skills : </label>
        <input type="checkbox" {...register("skill")} value="HTML" />
        HTML
        <input type="checkbox" {...register("skill")} value="CSS" />
        CSS
        <input type="checkbox" {...register("skill")} value="JS" />
        JS
        <br />
        <button type="submit" className="btn btn-primary">
          Submit
        </button>
      </form>

      <div>
        {show && (
          <div>
            <p>Name : {data.username}</p>
            <p>Age : {data.age}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default FormDemo1;

// Task : name , marks , sports , city , last year result file , favorite color 
// console after submit and print on screen as well 

//  Task 2 : ask this aboev details from user store it in a array and display the table containing all records 
