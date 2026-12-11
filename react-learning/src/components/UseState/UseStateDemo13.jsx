import React, { useState } from 'react'

const UseStateDemo13 = () => {
  const[name , setname] =useState("")
  const [age, setAge] =useState()
  const [marks, setMarks] =useState()

  function updateState()
  {
    // * react here does not render 3 times , it combines compatible updated into one batch and executes one batch and render only once
    setname("Harsh")
    console.log("name : " +  name)
    setAge(22);
    console.log("age  : " +  age )
    setMarks(33);
    console.log("Marks : " + marks )
  }
  return (
    <div>
      <h1>State Batching</h1>

      <h3>Name : {name}</h3>
      <h3>Age : {age }</h3>
      <h3>Marks : {marks}</h3>
      
      <button onClick={updateState}>Update All States</button>
    </div>
  )
}

export default UseStateDemo13
