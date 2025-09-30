import React from 'react';
import { Divider } from '@mui/material';
function About() {
    return ( 
        <>
        <Divider
      className='mx-[12%]'
      sx={{
        my: 4,
        height: 3,
        // border: "2px solid grey",
        borderRadius: 2,
        background: "linear-gradient(to right, #f9f4f9ff, #f9f4f9ff)",
        boxShadow: "0px 2px 8px rgba(160, 154, 154, 0.2)",
      }}
     />
               <h1 className='text-center font-serif text-gray-500 '> About </h1>    
               <h2 className='text-center font-serif text-gray-500 '> The Social Engineer's Board </h2>    
        <p className='font-serif text-start ml-20'>The Social Engineers' Board was established by students of MMMEC, Naveen Krishna Rai (ECE, 2016 passout) and Mohit Jha (ECE, 2016 passout) in the year 2013.
With the motto of <b> Grooming Personalities, </b>  the board aims at not only refining the engineering graduates academically, but holistically. It believes in the collective responsibility of the student fraternity towards the betterment of society and thus, constantly works in the direction of achieving this cause.
The board tries to achieve its goals by a series of various events conducted throughout the academic year, both inside and outside the university.
</p>
        </>
     );
}

export default About
;