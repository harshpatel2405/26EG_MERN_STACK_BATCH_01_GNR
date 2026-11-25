import React from 'react'

const PropsDemo4 = ({id , name , age}) => {
  return (
    <div>
      <div style={{height:"150px" , width:"300px", backgroundColor:"black", color:"white", border:"3px solid blue"}}>
        <h2>Id : {id}</h2>
        <h2>Name : {name}</h2>
        <h2>Age: {age}</h2>
      </div>
    </div>
  )
}

export default PropsDemo4
