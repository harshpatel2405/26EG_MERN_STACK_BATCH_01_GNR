// import React from 'react'

// const PropsDemo6 = (array) => {
//   return (
//     <div>
//       {
//         array.num.map((value)=>{
//             return <h1>{value}</h1>
//         })
//       }
//     </div>
//   )
// }

// export default PropsDemo6


import React from 'react'

const PropsDemo6 = ({num}) => {
  return (
    <div>
      {
        num.map((value)=>{
            return <h1>{value}</h1>
        })
      }
    </div>
  )
}

export default PropsDemo6
