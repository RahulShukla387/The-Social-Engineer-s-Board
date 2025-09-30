import React from 'react';
import Drishyaa from './Drishyaa';
import Highlight from './highlight';
function DrishyaaEvent() {
    return ( <>
       <Drishyaa/>
       <Highlight images={["/images/dhishani1.JPG","/images/dhishani2.JPG", "/images/dhishani3.JPG", "/images/dhishani4.JPG", "/images/dhishani5.JPG"] } />
    </> );
}

export default DrishyaaEvent;