"use client"
import React, { useEffect, useState } from 'react'

function PostByCat(props) {
      let [data, setData]=useState([])
        useEffect(()=>{
            fetch(`https://wowally.com/wp-json/wp/v2/posts?categories=${props.id}`).then(a=>a.json()).then(b=>setData(b))
        },[props.id])
  return (
    <>
   <section className='my-4'>
    <div className="container mx-auto">
        <h2 className='py-3 text-2xl text-blue-900 uppercase'>Category {props.catName} </h2>
        <div className="grid grid-cols-4 gap-3">
            {data.slice(0,4).map((a)=>(
                <div key={a.id}>
                    <img src="https://wowally.com/wp-content/uploads/2024/04/Cole-Barnett-And-Zanab-Jaffrey-Relationship.jpg" alt="" />
                    <p>{a.title.rendered}</p>
                </div>
            ))}
                
        </div>
    </div>
   </section>
   </>
  )
}

export default PostByCat