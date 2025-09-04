import Link from 'next/link'
import React from 'react'

function Footer() {
  return (
    <div className='bg-blue-950 text-white p-6 text-center'> 
            <nav className='space-x-5'>
                <Link href="">     Home </Link> <Link href=""> About Us</Link> <Link href=""> Write for Us</Link> <Link href=""> 
                Contact Us </Link><Link href=""> Writing</Link> <Link href=""> Shopping</Link> <Link href=""> GAMING Travel </Link>
            </nav>
            <p className='pt-5'>Use of this web site constitute acceptance of the Terms of Use andPrivacy Policy GDPR
© wowally.com 2023 <br />
Article by wowally.com All right reserved. </p>
    </div>
  )
}

export default Footer