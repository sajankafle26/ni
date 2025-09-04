"use client"
import { useParams } from 'next/navigation'
import React, { useEffect, useState } from 'react'

function page() {
    let {cat}=useParams()
     let [data, setData]=useState([])
            useEffect(()=>{
                fetch(`https://wowally.com/wp-json/wp/v2/posts?categories=${cat}`).then(a=>a.json()).then(b=>setData(b))
            },[cat])
  return (
    <> 
        <section>
            <div className="container mx-auto py-6">
                    <h2>Category Post</h2>
                    <div className="grid grid-cols-4 gap-3">
            {data.map((a)=>(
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

export default page