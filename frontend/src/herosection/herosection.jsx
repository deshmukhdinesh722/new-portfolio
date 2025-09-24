import React from 'react'
import { PiLinkedinLogoLight } from "react-icons/pi";
import { IoLogoInstagram } from "react-icons/io";
import { MdOutlineWhatsapp } from "react-icons/md";
import { CiMail } from "react-icons/ci";
import { RiGithubLine } from "react-icons/ri";
import { Link } from 'react-router-dom';

function Herosection() {
    return (
        <div className=' lg:flex lg:justify-between  '>
    <div className='lg:font-bold lg:pl-15 pl-1 pr-1  lg:text-left text-center pt-10 pb-20'>
      <p className='text-[20px] lg:font-bold font-extrabold lg:hidden'>WELCOME</p>
      <p className="lg:flex gap-20 lg:text-[78px] font-bold hidden">Hello</p>
      <p className='lg:text-[78px] text-[32px] lg:font-bold font-extrabold'>I'm Dinesh Deshmukh</p>
      <p className='lg:text-[40px] text-[25px]'>And I'm a <b className='text-[#58e6ff]'> Developer</b></p>
      <p className=' text-[#58e6ff] text-3xl pt-6 flex gap-5 lg:pl-2 pl-16  '> 
       <Link to='https://www.linkedin.com/in/dinesh-deshmukh-9a7596293/'> <PiLinkedinLogoLight /></Link>
       <Link to='https://www.instagram.com/dinesh_7602_'> <IoLogoInstagram /></Link>
       <Link to='https://api.whatsapp.com/qr/B5WUH6NCIGQXK1?autoload=1&app_absent=0'><MdOutlineWhatsapp /></Link>
       <Link to='dineshdeshmukh168@gmail.com'>  <CiMail /></Link>
       <Link to='https://github.com/deshmukhdinesh722/'>   <RiGithubLine /></Link>
        
       
      </p>

      
    </div>
     {/* <div  >
          <img src={dd1} alt="Dinesh" height="400" width="400" />              //    IMG HERE 
    </div>  */}
  


   </div>
   
    )
}

export default Herosection
