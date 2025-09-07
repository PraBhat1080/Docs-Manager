import React, { useState } from 'react'
import Cards from "./Cards"
import { useRef } from 'react';

const Foreground = () => {

 const ref = useRef(null);

  const data = [
    { 
      desc: "This is the task or note i wrote here", filesize: ".9mb", close: true, tag: { isOpen: true, tagTitle: "Download Now", tagColor: "green" } ,
    },
    { 
      desc: "This is the task or note i wrote here", filesize: ".9mb", close: true, tag: { isOpen: true, tagTitle: "Download Now", tagColor: "blue" } ,
    },
    { 
      desc: "This is the task or note i wrote here", filesize: ".9mb", close: true, tag: { isOpen: true, tagTitle: "Upload", tagColor: "green" } ,
    },
  ];

  return (
    <div ref={ref} className="fixed z-[3] p-5 top-0 left-0 w-full h-full flex gap-5 flex-wrap ">
      {data.map((item, index)=>(
        <Cards data={item} reference={ref}/>
        ))}

    </div>
  );
}

export default Foreground