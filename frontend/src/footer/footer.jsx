import React from 'react'
import { Link } from 'react-router-dom'

function Footer() {
    return (
        <>
        <div className='text-center text-white font-extralight lg:text-xl h-20 '>
         <p>© 2024, Dinesh Deshmukh All rights reserved</p>

         <p>Design by<Link to ='/'> DWebs</Link></p>
        </div>
        <div >
<div className='lg:hidden flex gap-5  text-white  pl-9 pb-10'>
    <p><Link to="/about">About</Link></p>
    <p><Link to="/portfolio">Portfolio</Link></p>
    <p><Link to="https://www.youtube.com/@5_MiN_ai_1608">Channal</Link></p>
    <p><Link to="/contact">Contact</Link></p>


</div>
        </div>
        </>
    )
}

export default Footer
