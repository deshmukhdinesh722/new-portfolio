import axios from 'axios';
import React, { useEffect, useState } from 'react'

function Contact() {
    const[contact,setContact]=useState('');
    const [name,setName]=useState('');
    const [phno,setPhone]=useState('');
    const [email,setEmail]=useState('');
    const [comment,setComment]=useState('');


    useEffect(()=>{
        const fetchData=async()=>{
            const result=await axios.get(`${import.meta.env.VITE_API_URL}/user/displayContact`);
            // console.log(result?.data?.data);
            setContact(result?.data?.data);
            
        }
        fetchData();
    },[])

   async function postData(e) {
    e.preventDefault();
    try {
        await axios.post(`${import.meta.env.VITE_API_URL}/user/addUserContact`, {
            email,
            name,
            phno,
            comment
        });
        setName('')
        setEmail('')
        setPhone('')
        setComment('')
        console.log("Data submitted successfully");
    } catch (error) {
        console.error("Axios Error:", error.message);
    }
}



    return (
      <>
 <div className='lg:flex'>
 {Array.isArray(contact) && contact.length >0?
 
 contact.map((i)=>(
       <p className='lg:pt-35 pt-10'>
<p className='p-5 lg:text-2xl text-xl font-extralight text-center lg:pt-10 lg:pl-15 '>
       <p className='lg:bg-[#393939] rounded-4xl lg:pb-10 lg:pt-10  lg:pl-10 lg:pr-10'>
        <b>Email:</b> {i.email}
       </p>
       
</p>
<p className='p-5 lg:text-2xl text-xl font-extralight text-center lg:pt-10 lg:pl-15 '>
       <p className='lg:bg-[#393939] rounded-4xl lg:pb-10 lg:pt-10  lg:pl-10 lg:pr-10'>
        <b>Calling No:</b> {i.phno}
       </p>
       
</p></p>
 ))
 :<>no data</> }
        <div className='text-center p-10 pt-10 font-extralight pb-20'>
            
        <p className='lg:text-5xl text-3xl font-extrabold text-center pb-10'>Contact</p>
            <form action="">
                 <input value={name} onChange={(e)=>setName(e.target.value)} type="text" name="" id="name" placeholder='Name' className='lg:bg-[#393939] bg-[#222323] opacity-75  rounded-2xl text-center h-15 w-75 lg:w-150  text-xl'/><br/><br/><br/>
                 <input value={email} onChange={(e)=>setEmail(e.target.value)} type="email" name="" placeholder=' Email' id="email" className='lg:bg-[#393939] bg-[#222323] opacity-75  rounded-2xl text-center h-15 w-75 lg:w-150 text-xl'/><br/><br/><br/>
                <input  value={phno} onChange={(e)=>setPhone(e.target.value)} type="phone" name="" id="phone" placeholder='phone no' maxLength={10} minLength={10}  className='lg:bg-[#393939] opacity-75  bg-[#222323] rounded-2xl text-center h-15 w-75 lg:w-150 text-xl'/><br/><br/><br/>
                 <input value={comment} onChange={(e)=>setComment(e.target.value)} type="textarea" name="" placeholder='Comment' id="comment" className='lg:bg-[#393939] bg-[#222323] opacity-75  rounded-2xl text-center h-15 w-75 lg:w-150 text-xl'/><br/><br/><br/>
               
                <button className='lg:bg-[#5b5b5b] bg-[#222323] w-50 rounded-3xl  lg:h-18 h-12 text-[18px] hover:bg-[#4f7c85]  opacity-92 lg:opacity-100'
                onClick={postData}
                >
                    Submit
                </button>
            </form>
        </div>
        </div>
        </>
    )
}

export default Contact
