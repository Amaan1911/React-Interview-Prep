// import React from 'react'
// import { useState } from 'react';

// const StarRating = ({starCount = 5}) => {
//     const  [starValue,setStarValue] = useState();
//     const [hovervalue,setHoverValue] = useState(0);
//     const isActive = hovervalue > index || (hovervalue === 0 && starValue > index);

// <span
//   key={index}
//   className={isActive ? "gold" : ""}
// >
//   &#9733;
// </span>

//     console.log(hovervalue);
//   return (

//     <div className='container'>

//   {new Array(starCount).fill(0).map((_,index)=>{
//       return <span onClick={()=>setStarValue(index + 1)}
//       onMouseEnter={()=>setHoverValue(index+1)}
//       onMouseLeave={()=>setHoverValue(0)}
//         className={isActive ? "gold" : ""} key={index}>&#9733;</span>
//     })}
    
//     </div>
// )
// }

// export default StarRating

import React, { useState } from "react";

const StarRating = ({ starCount = 5 }) => {
  const [starValue, setStarValue] = useState(0);
  const [hoverValue, setHoverValue] = useState(0);

  return (
    <div className="container">
      {[...Array(starCount)].map((_, index) => {
        const effectiveValue = hoverValue || starValue;
        const isActive = effectiveValue > index;

        return (
          <span
            key={index}
            onClick={() => setStarValue(index + 1)}
            onMouseEnter={() => setHoverValue(index + 1)}
            onMouseLeave={() => setHoverValue(0)}
            className={isActive ? "gold" : ""}
          >
            &#9733;
          </span>
        );
      })}
    </div>
  );
};

export default StarRating;

