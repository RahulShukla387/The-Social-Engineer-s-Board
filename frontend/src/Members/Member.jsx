import React from 'react';
// import Incharge from './Incharge';
import Faculty from './Faculty';
import Members from './Members';
import Incharge from './Incharge';
function Member() {
    return ( <>
    <div className='mt-[10%]'>
    <Faculty/>
    <Incharge/>
    <Members/>
    </div>
    </>  );
}

export default Member;