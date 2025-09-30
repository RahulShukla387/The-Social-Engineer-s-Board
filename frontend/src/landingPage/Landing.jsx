import React from 'react';
import Navbar from '../Navbar';
import Highlight from './HighLights';
import Events from './Events';
import About from './aboutClub';
import Footer from '../Footer';
function Landing() {
    return ( 
        <>
        <Highlight/>
        <About/>
        <Events/>
        </>
     );
}

export default Landing;