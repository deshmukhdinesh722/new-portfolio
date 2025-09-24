import React, { useEffect, useState } from 'react'
import { SiMongodb } from "react-icons/si";
import { SiExpress } from "react-icons/si";
import { RiReactjsFill } from "react-icons/ri";
import { FaGitlab, FaNodeJs } from "react-icons/fa";
import { IoLogoJavascript } from "react-icons/io";
import { FiGithub } from "react-icons/fi";
import { FaGitAlt } from "react-icons/fa6";
import { FaJava } from "react-icons/fa";
import { AiOutlinePython } from "react-icons/ai";
import { GrMysql } from "react-icons/gr";
import { TbBrandVscode } from "react-icons/tb";
import { FaFigma } from "react-icons/fa";
import { FiGitlab } from "react-icons/fi";
import { BsFiletypeSql } from "react-icons/bs";
import { SiSpring } from "react-icons/si";
import axios from 'axios';



function Portfolio() {

    const [exp,setExp]=useState('');
    const [project,setProject]=useState('');

useEffect(()=>{
    const fetchData=async()=>{
        const result=await axios.get('http://localhost:5000/user/displayExp');
        const result2=await axios.get('http://localhost:5000/user/displayProject');

        // console.log(result2?.data?.data);
        setExp(result?.data?.data);
        setProject(result2?.data?.data)
        
    }

    fetchData();
},[])
    return (
        <>
        <div className=' h-full'>
             <p className='lg:text-5xl  text-[28px] font-extrabold text-center pt-10'>Professional Experience</p>
        {Array.isArray(exp) && exp.length >0 ?
        exp.map((i)=>(
            <div className='lg:flex gap-20 m-1 lg:pt-5 pt-1 lg:pl-25'>
            <div className='lg:w-full  h-full lg:h-50 lg:pt-2 lg:bg-[#393939] bg-[#222323] rounded-3xl '>
                <p className='p-5 text-center font-extrabold lg:text-4xl text-2xl'>{i.position}
</p>
                <p className='p-5 text-center pt-1 font-extralight text-[19px]'>
                   {i.company}
 <br/>
                   <p className='font-extralight text-[16.5px]'>{i.duration}</p>
                </p>
            </div><br/>
                
        </div>
        ))
        :<>NO EXP</>}
             <p className='lg:text-5xl text-[28px] font-extrabold text-center pt-10'>Technical Skills</p>

        <div className='lg:flex gap-20 m-10 lg:pt-5 pt-1 lg:pl-20 lg:pr-0 h-full'>
            <div className='lg:w-full lg:p-15 lg:h-full lg:pt-2 lg:bg-[#393939] bg-[#222323] rounded-3xl '>
                <p className='p-5 text-center lg:font-extrabold  lg:text-[100px] text-4xl pl-15 lg:pb-5 lg:pt-5 pb-10 lg:flex gap-25 text-[#58e6ff] hidden '>      
                   <IoLogoJavascript />
                    <FaNodeJs />
                    <RiReactjsFill />
                     <SiExpress />
                    <SiMongodb/>
                </p>
                <p className='p-5 text-center font-extrabold  lg:text-[100px] text-4xl pl-15 lg:pb-5 lg:pt-5 pb-10 lg:flex gap-25 text-[#58e6ff] hidden '>

                    <FiGithub/>
                    <FaGitAlt/>
                    <FaGitlab/>
                       <FaJava/>
                       <AiOutlinePython/>
                     
                    
                </p>
                <p className='p-5 text-center font-extrabold lg:text-[100px] text-4xl pl-15 lg:pb-5 lg:pt-5 pb-10 lg:flex gap-25 text-[#58e6ff] hidden'>
  <BsFiletypeSql/>
  <GrMysql/>
<TbBrandVscode/>
<FaFigma/>
<SiSpring/>
                </p>   
            </div>
            <div className='p-5 w-full  h-full  bg-[#222323] rounded-3xl flex gap-15 lg:hidden'>

                 <p className=' text-center    text-4xl   text-[#58e6ff]  '>      
                   <IoLogoJavascript />
                    <FaNodeJs />
                    <RiReactjsFill />
                     <SiExpress />
                    <SiMongodb/>
                </p>
                <p className=' text-center    text-4xl     gap-25 text-[#58e6ff] lg:hidden '>

                    <FiGithub/>
                    <FaGitAlt/>
                    <FaGitlab/>
                       <FaJava/>
                       <AiOutlinePython/>
                     
                    
                </p>
                <p className='text-center    text-4xl     gap-25 text-[#58e6ff] lg:hidden'>
  <BsFiletypeSql/>
  <GrMysql/>
<TbBrandVscode/>
<FaFigma/>
<SiSpring/>
                </p>
                </div>
        </div>
         <p className='lg:text-5xl text-3xl font-extrabold text-center pt-10'>Projects</p>
     <div className='lg:flex gap-20 m-10 lg:pt-5 pt-1 '>{
        Array.isArray(project) && project.length >0?
           project.map((i)=>(
            <div className='lg:w-275 h-full  lg:bg-[#393939] bg-[#222323] rounded-3xl '>
                <p className='p-5 text-center font-extrabold lg:text-3xl text-2xl'>{i.prName}</p>
                <p className='p-5 text-center pt-1 font-extralight text-[19px]'>
                    {i.Technoloies}
                </p>
            <br/>
            
    </div>
           ))
        :<></>
     }</div>
        </div>
        </>
    )
}

export default Portfolio
