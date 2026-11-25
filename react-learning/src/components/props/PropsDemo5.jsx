// import React from "react";

// const PropsDemo5 = (props) => {
//   return (
//     <div>
//       <h1>Id :{props.data.id}</h1>
//       <h1>Name :{props.data.name}</h1>
//     </div>
//   );
// };

// export default PropsDemo5;
import React from 'react'

const PropsDemo5 = ({data}) => {
  return (
    <div>
       <h1>Id :{data.id}</h1>
//       <h1>Name :{data.name}</h1>
    </div>
  )
}

export default PropsDemo5
