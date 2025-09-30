import React from 'react';
import { Typography } from '@mui/material';
function Drishyaa() {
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

 Drishyaa <br />

</Typography>
    <div className=' mb-10 grid grid-cols-[0.1fr_4fr_0.1fr] ' >
     <div>
     </div>
     <div className='mt-5'>
       <h2  className=' text-start font-serif text-gray-500 ' >Drishyaa is not just an event, it is a vision. A platform dedicated to nurturing young minds and shaping brighter futures.</h2>    
     </div>
     <div>

     </div>
    </div>
    <div className='grid grid-cols-[0.1fr_4fr_2fr_0.1fr] ' >
     <div>
     </div>
     <div className='mt-5'>
       <h2  className=' text-start font-serif text-gray-500 ' > Through collective efforts, we aim to support students in their journey of growth and success. This social initiative brings together ideas, opportunities, and guidance for the leaders of tomorrow.</h2>    
     </div>
     <div>
       <img className='  rounded-full w-[70%]' src="\images\dhishani2.JPG" alt="" />
     </div>
     <div>

     </div>
    </div>
    <div className='grid grid-cols-[0.1fr_2fr_4fr_0.1fr] ' >
     <div>
     </div>
     <div>
       <img className='  rounded-full w-[70%]' src="\images\dhishani2.JPG" alt="" />
     </div>
     <div className='mt-5'>
       <h2  className=' text-start font-serif text-gray-500 ' > With this event, we aspire to create meaningful impact and inspire change. Together, let’s empower students and build a stronger tomorrow.</h2>    
     </div>
     <div>

     </div>
    </div>
    </> );
}

export default Drishyaa;