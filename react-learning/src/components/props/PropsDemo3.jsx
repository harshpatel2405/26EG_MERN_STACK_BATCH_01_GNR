import React from 'react'

// const PropsDemo3 = ({id , name}) => {
const PropsDemo3 = (data) => {
    // destructuring (storing data from data into id and name)
    const {name , id} = data;
  return (
    <div>
      <h1>ID : {id}</h1>
      <h1>Name : {name}</h1>
    </div>
  )
}

export default PropsDemo3
