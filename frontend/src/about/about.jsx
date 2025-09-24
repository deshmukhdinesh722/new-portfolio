import React from 'react';
import axios from 'axios';
import { useState } from 'react';
import { useEffect } from 'react';


function About() {
    const [profile,setProfile]=useState('ss')
    const [q,setQ]=useState('q')

    useEffect(()=>{
       
         const fetchData=async ()=>{
            const result= await axios.get('http://localhost:5000/user/displayProfile');
            const result2=await axios.get('http://localhost:5000/user/displayQ')
            
            setProfile(result?.data?.data)
            setQ(result2?.data?.data)
            // console.log(result2?.data?.data);
            
         }
         fetchData();
    },[])

    return (
        <>
        <p className='lg:text-5xl text-3xl font-extrabold text-center pt-10 '>Profile </p>
 
<p className='p-5 lg:text-2xl text-xl font-extralight text-center lg:pt-10 lg:pl-15 '>
       <p className='lg:bg-[#393939] rounded-4xl lg:pb-10 lg:pt-10  lg:pl-10 lg:pr-10'>
     {Array.isArray(profile) && profile.length > 0 ? (
    profile.map((item, index) => (
        <h1 key={index}>{item.profile}</h1>
    ))
) : (
    <h1>NO DATA</h1>
)}

       </p>
</p>
        <p className='lg:text-5xl text-3xl font-extrabold text-center pt-10'>Qualification</p>
        <div className='lg:flex gap-20 m-10 lg:pt-5 pt-1'>{Array.isArray(q) && q.length>0 ?q.map((i)=>(<>
            <div className='lg:w-275  h-50 lg:bg-[#393939] bg-[#222323] rounded-3xl '>
                <p className='p-5 text-center font-extrabold lg:text-4xl text-2xl'>{i.degree}</p>
                <p className='p-5 text-center pt-1 font-extralight text-[19px]'>
                    {i.institute} <br/>
                   <p className='font-extralight text-[16.5px]'>{i.location}</p>
                </p>
            </div><br/></>
        )) :<>NO DATA</>}           

</div>
        </>
    )
}

export default About
