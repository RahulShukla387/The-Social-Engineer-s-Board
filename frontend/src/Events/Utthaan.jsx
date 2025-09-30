import React from 'react';
import { Typography } from '@mui/material';
function Utthaan() {
    return ( <>
         <Typography
  className='text-center mt-[10%] mb-10  text-gray-500'
variant="h2"
sx={{
fontWeight: 800,
lineHeight: 1.05,
fontSize: { xs: "1rem", sm: "2.5rem", md: "3.5rem" },
// gradient text
background: "linear-gradient(90deg,rgba(89, 173, 89, 1),rgba(100, 23, 225, 1))",
WebkitBackgroundClip: "text",
WebkitTextFillColor: "transparent",
// subtle letter spacing for elegance
letterSpacing: "-0.5px",
}}
>

 Utthaan <br />

</Typography>
    <div className=' ml-10 mb-10 grid grid-cols-[0.1fr_4fr_2fr_0.1fr] ' >
     <div>
     </div>
     <div className='mt-10'>
       <h2  className=' text-start font-serif text-gray-500 ' >Utthaan, an initiative of the Social Engineers Board, offers students a meaningful opportunity to participate in a constructive social campaign. <br /> Event Conducted in two phases. </h2>    
     </div>
     <div>
       <img style={{borderRadius: "2rem"}} className= ' w-[70%]' src="\images\uthani6.jpg" alt="" />
     </div>
     <div>

     </div>
    </div>
    <div className=' ml-10  grid grid-cols-[0.1fr_2fr_4fr_0.1fr] ' >
     <div>
     </div>
     <div>
       <img style={{borderRadius: "2rem"}} className='  w-[70%] ' src="\images\uthani5.jpg" alt="" />
     </div>
     <div className='mt-5'>
       <h2  className=' text-start font-serif text-gray-500 ' > The first phase included practical services such as tree plantation and assistance activities.</h2>    
     </div>
     <div>

     </div>
    </div>
    <div className='  ml-10 mt-5 grid grid-cols-[0.1fr_4fr_2fr_0.1fr] ' >
     <div>
     </div>
     <div className='mt-5'>
       <h2  className=' text-start font-serif text-gray-500 ' >In the second phase, students contributes by donating clothes, stationery, books, and other items, which are distributed to those who are in need.</h2>    
     </div>
     <div>
       <img  style={{borderRadius: "2rem"}} className='  w-[70%]  ' src="\images\uthani1.jpg" alt="" />
     </div>
     <div>

     </div>
    </div>
    </>  );
}

export default Utthaan;