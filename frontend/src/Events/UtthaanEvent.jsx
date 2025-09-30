import React from 'react';
import Utthaan from './Utthaan';
import Highlight from './highlight';
function UtthaanEvent() {
    return ( <>
        <Utthaan/>
        <Highlight images={["/images/uthani6.jpg","/images/uthani1.jpg", "/images/uthani2.jpg", "/images/uthani3.jpg", "/images/uthani4.jpg", "/images/uthani5.jpg"] } /> 
    </> );
}

export default UtthaanEvent;