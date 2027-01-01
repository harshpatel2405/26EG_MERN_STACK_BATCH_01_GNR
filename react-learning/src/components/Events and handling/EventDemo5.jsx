/*
1. Project requirements
Create a Job Application Form with the following fields.
Field	            Input type
Full Name	        Text
Email	            Email
Mobile Number	    Number
Password	        Password
Confirm Password	Password
Date of Birth   	Date
Gender	            Radio
Skills	            Checkboxes
Experience	        Select
Expected Salary	    Number
Portfolio URL	    URL
About Yourself	    Textarea
Resume	            File

password : "",
        cPassword : "",
        dob : "",
        gender : "",
        skills :[],
        exp : "",
        salary :"",
        url :"",
        about: "",
        resume : "",
*/

import React, { useState } from 'react'

const EventDemo5 = () => {

    const [formSubmitted, setformSubmitted] = useState(false)
    const [loading, loadingStarted] = useState(false)

    const [form , setForm] = useState({
        fullName : "",
        email : "",
        mobile : "",
        
    })

    const handleChange = (e)=>{
        const {name , value} = e.target;

        setForm({...form, [name] : value} )
    // console.log(e.target.name, e.target.value)
}


    const handleSubmit = (e)=>{
        e.preventDefault()
        console.log(form)
        loadingStarted(true);

        setTimeout(()=>{
        loadingStarted(false);
    setformSubmitted(true);

        }, 1000)


    }

  return (
    <div>
      <form onSubmit={handleSubmit}>
        Full Name : <input type="text" name="fullName" onChange={handleChange}/><br/>
        Email : <input type="email" name="email" onChange={handleChange}/><br/>
        Mobile Number : <input type="mobile" name="mobile" onChange={handleChange}/><br/>
        <input type="submit"/>
      </form>

      {/* {(loading == true && formSubmitted === false)? <h3>Loading</h3>:<h3>Data Submitted Successfully</h3>} */}

      {loading && <h3>Loading</h3>}
      {formSubmitted && <h3>Form Submitted Successfully</h3>}
    </div>
  )
}

export default EventDemo5
