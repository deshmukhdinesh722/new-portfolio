import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { CiMail } from 'react-icons/ci';
import { IoLogoInstagram } from 'react-icons/io';
import { MdOutlineWhatsapp } from 'react-icons/md';
import { PiLinkedinLogoLight } from 'react-icons/pi';
import { RiGithubLine } from 'react-icons/ri';
import { data, Link, Links } from 'react-router-dom';

function AdminHerosection() {
    
   const [profile, setProfile] = useState('')
const [contact, setContact] = useState('')
const [email, setEmail] = useState('')
const [phno, setPhno] = useState('')
const [degree, setDegree] = useState('')
const [institute, setInstitute] = useState('')
const [location, setLocation] = useState('')
const [position, setPosition] = useState('')
const [company, setCompany] = useState('')
const [duration, setDuration] = useState('')
const [prName, setPrName] = useState('')
const [Technoloies, setTechnologies] = useState('')





async function updateProfile(){
 try {
   await axios.put(`${import.meta.env.VITE_API_URL}/admin/updateProfile`,{
    profile
  })
        console.log("Updated successfully");

  
 } catch (error) {
  console.log(error);
  
 }
}

async function updateContact(e) {
  try {
    await axios.put(`${import.meta.env.VITE_API_URL}/admin/updateContact`,{
      email,phno
    })

    console.log("Updated Successfully");
    
  } catch (error) {
    console.log(error);
    
  }
}

async function submitQ(e) {
  e.preventDefault();
  try {
    await axios.post(`${import.meta.env.VITE_API_URL}/admin/addQ`,{
      degree,institute,location
    })

    console.log("ADDED Successfully");
    
  } catch (error) {
    console.log(error);
    
  }
}
async function addExp(e) {
  e.preventDefault();
  try {
    await axios.post(`${import.meta.env.VITE_API_URL}/admin/addExp`,{
      position,company,duration
    })

    console.log("ADDED Successfully");
    
  } catch (error) {
    console.log(error);
    
  }
}

async function addProject(e) {
  e.preventDefault();
  try {
    await axios.post(`${import.meta.env.VITE_API_URL}/admin/addPro`,{
     prName,Technoloies
    })

    console.log("ADDED Successfully");
    
  } catch (error) {
    console.log(error);
    
  }
}
    
    
    useEffect(()=>{
      const fetchData=async()=>{
        const resultProfile= await axios.get(`${import.meta.env.VITE_API_URL}/user/displayProfile`);
        const resultQ=await axios.get(`${import.meta.env.VITE_API_URL}/user/displayQ`);
        const resultContact=await axios.get(`${import.meta.env.VITE_API_URL}/user/displayContact`);
        const resultExp=await axios.get(`${import.meta.env.VITE_API_URL}/user/displayExp`);
        const resultProject=await axios.get(`${import.meta.env.VITE_API_URL}/user/displayProject`);

        // console.log(resultProfile);
        
        setProfile(resultProfile?.data?.data);
        setContact(resultContact?.data?.data);
        
      }
      fetchData();
    },[])
    
    
    return (
          <div className=' bg-white text-xl border-3 font-extralight p-5'>
<p className='text-3xl border-2 w-60 text-center h-15 pt-2'>ADMIN PORTAL</p><br/>
<p className='text-3xl border-2 w-60 text-center h-15 pt-2 bg-amber-500'><Link to='/comments'>--COMMENTS--</Link></p><br/>


    <p className='border-2 w-60 text-center h-15 pt-3'><b>Profile</b></p><br/>
    
  
  <div >
    <input  onChange={(e) => setProfile(e.target.value)} type="text" className='border-2' /><br/>
    {/* {i?.profile} */}
    <br/>

  <button onClick={updateProfile} className='bg-amber-600 w-50 h-10  rounded-2xl hover:bg-amber-400'>
    Update Profile
</button>
  </div>

  {

  }


<br/><br/>
<p className='border-2 w-60 text-center h-15 pt-3' ><b> Qualification</b></p><br/>
  Degree <input onChange={(e)=>setDegree(e.target.value)} type="text" className='border-2 ' /><br/><br/>
   Institute <input onChange={(e)=>setInstitute(e.target.value)} type="text" className='border-2 '/><br/><br/>
   Location <input onChange={(e)=>setLocation(e.target.value)} type="text" className='border-2 '/><br/><br/>

<button onClick={submitQ} className='bg-amber-600 w-50 h-10  rounded-2xl hover:bg-amber-400'>
    Add Qulification
</button>
<br/><br/>

 <p className='border-2 w-80 text-center h-15 pt-3' ><b>Professional  Experience</b></p><br/>
  Position <input onChange={(e)=>setPosition(e.target.value)} type="text" className='border-2 '/><br/><br/>
   Company Name <input onChange={(e)=>setCompany(e.target.value)} type="text" className='border-2 '/><br/><br/>
   Duartion  <input onChange={(e)=>setDuration(e.target.value)} type="text" className='border-2 '/><br/><br/>
<button onClick={addExp} className='bg-amber-600 w-50 h-10  rounded-2xl hover:bg-amber-400'>
    Add Experience
</button>
<br/><br/>
  
<p className='border-2 w-60 text-center h-15 pt-3' ><b> Projects</b></p><br/>
  Project Name <input onChange={(e)=>setPrName(e.target.value)} type="text" className='border-2 '/><br/><br/>
  Technologies <input onChange={(e)=>setTechnologies(e.target.value)} type="text" className='border-2 '/><br/><br/>
<button onClick={addProject} className='bg-amber-600 w-50 h-10  rounded-2xl hover:bg-amber-400'>
    Add Project
</button>
<br/><br/>

  <p className='border-2 w-60 text-center h-15 pt-3' ><b> Contact</b></p><br/>
{
  Array.isArray(contact) && contact.length > 0?
  contact.map((i)=>(
    <>
    Email  <input  onChange={(e)=>setEmail(e.target.value)} type="text" className='border-2 '/><br/><br/>
Phone No  <input  onChange={(e)=>setPhno(e.target.value)} type="text" className='border-2 '/><br/><br/>
    </>
  ))
  :<></>
}

<button onClick={updateContact} className='bg-amber-600 w-50 h-10  rounded-2xl hover:bg-amber-400'>
    Update contact
</button>
<br/><br/>
   </div>

   
    )
}

export default AdminHerosection
