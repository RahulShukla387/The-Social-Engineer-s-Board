import React from 'react';
import { Typography } from '@mui/material';
function Dhishan() {
    return ( <>
         <Typography
  className='text-center mt-[5%] mb-10  text-gray-500'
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

 Dhishaan <br />

</Typography>
    <div className=' mb-10 grid grid-cols-[0.1fr_4fr_2fr_0.1fr] ' >
     <div>
     </div>
     <div className='mt-5'>
       <h2  className=' text-start font-serif text-gray-500 ' >Dhishan event is poised to be a significant occasion bringing together influential leaders to discuss and shape the future of governance. Each challenge faced is a chance to evolve, fortifying our resolve and enriching our collective wisdom</h2>    
     </div>
     <div>
       <img className='  rounded-full w-[70%]' src="\images\dhishani4.JPG" alt="" />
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
       <h2  className=' text-start font-serif text-gray-500 ' > This phase of the journey not only tests our mettle but also unites us in pursuing a shared vision, ensuring that every participant emerges stronger, ready to contribute to our legacy of intellectual leadership and innovation.</h2>    
     </div>
     <div>

     </div>
    </div>
    </> );
}

export default Dhishan;