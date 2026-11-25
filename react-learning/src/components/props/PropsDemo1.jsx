import React from 'react'

const PropsDemo1 = (props) => {
    console.log(props)
  return (
    <div>
      {/* This is a object so it cannot be printed like this */}
      {/* <h1>Props : {props}</h1> */}
    
    <h1>Name : {props.name}</h1>

    </div>
  )
}

export default PropsDemo1
