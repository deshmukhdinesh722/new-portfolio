import React from 'react'
import dwebs from '../assets/dwebs.png';
import { Link } from 'react-router-dom';
import { CiMenuBurger } from "react-icons/ci";
import { CiMenuKebab } from "react-icons/ci";
import { MdOutlineMenu } from "react-icons/md";

function Header() {
    return (
    <header className='sticky top-0 z-50 lg:bg-[#222323] bg-black  pr-12 lg:m-5 pt-5 lg:pl-7 text-3xl flex lg:gap-20 justify-between'>

        <p className='text-[#58e6ff] w-35 lg:w-50 pb-5'>  <Link to="/">   
               <img src={dwebs} alt="Dinesh" height='5' width='200'/></Link>  
        </p>


        <p className='lg:flex gap-20  text-xl p-2 font-bold hidden'>
            <h1>
                <Link to ='/about'>About</Link>
                </h1>
            <h1>
                <Link to ='/portfolio'>Portfolio</Link>
            </h1>
            <h1>
                <Link to ='https://www.youtube.com/@5_MiN_ai_1608'>Channal</Link>
            </h1>
            <h1>
                <Link to ='/contact'>Contact</Link>
            </h1>

        </p>
        <p className='text-[#58e6ff] lg:hidden pt-2'>
           {/* <CiMenuBurger />   */}
           {/* <CiMenuKebab /> */}
           {/* <MdOutlineMenu /> */}
        </p>
   

        

    </header>
    )
}

export default Header
