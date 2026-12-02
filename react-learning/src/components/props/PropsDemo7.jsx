// * Default Props and Fallback Values	  


import React from 'react'


// default props
const PropsDemo7 = ({name="User", age = 20 , address ="XYZ", id }) => {
  return (
    <div>
      <h1>Name : {name}</h1>
      <h2>Age : {age}</h2>
      <h3>Address : {address}</h3>

      {/* fall back value */}
      <h4>ID : {id || 101}</h4>
    </div>
  )
}

export default PropsDemo7
