import React from 'react';
import { useState } from 'react';
import { useEffect } from 'react';
import axios from 'axios';
function Notice () {
      const [Data, setData] = useState([]);
  async function getData() {
    // let res = await axios.get("http://localhost:5000/demo");  //it is for get request
    let res = await axios.post("http://localhost:5000/api/getNotice");  //it is for get request
    setData(res.data);
  }
   useEffect(()=>{
    getData();
   },[])
    return ( <>

<div className="mt-20 max-w-3xl mx-auto">
           <h1  className=' text-center font-serif text-gray-500 ' > Notice Section  </h1>    
  <ul className="space-y-4">
    {Data && Data.map((notice, index) => (
      <div key={index} className="bg-white shadow-md rounded-lg p-4 hover:shadow-xl transition-shadow duration-300">
        <a
          href={notice.imgUrl}
          download={notice.originalName || notice.title}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 font-semibold hover:text-blue-800 hover:underline transition-colors duration-200"
        >
          {notice.title}
        </a>
      </div>
    ))}
  </ul>
</div>


    </> );
}

export default Notice ;