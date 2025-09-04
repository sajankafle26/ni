"use client"
import Link from 'next/link'
import React, { useEffect, useState } from 'react'
import { IoIosSearch } from "react-icons/io";

function Header() {
    let [data, setData]=useState([])
    useEffect(()=>{
        fetch('https://wowally.com/wp-json/wp/v2/categories').then(a=>a.json()).then(b=>setData(b))
    },[])
  return (
     <>
     <header className='py-3 border-b'>
        <div className="container mx-auto flex justify-between items-center">
            <Link href="/">
            <img src="https://wowally.com/wp-content/themes/wowally/img/logo.png" alt="" />
            </Link>
            <nav className='space-x-3 font-bold'>
                {data.map(a=><Link href={`/category/${a.id}`} key={a.id}>{a.name}</Link>)}
            </nav>
            <form className='relative'>
                <input type="text" className='border rounded-[20px] p-2' name="" placeholder="Search..." /><IoIosSearch className='absolute right-[30px] top-2'/>
            </form>
            <iframe scrolling="no" border="0" frameborder="0" marginwidth="0" marginheight="0" allowtransparency="true" src="https://www.ashesh.com.np/linknepali-time.php?time_only=no&font_color=333333&aj_time=yes&font_size=14&line_brake=0&bikram_sambat=0&api=400191p321" width="308" height="22"></iframe>
        </div>
     </header>
     </>
  )
}

export default Header