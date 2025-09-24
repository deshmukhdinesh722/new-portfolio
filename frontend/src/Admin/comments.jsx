import axios from 'axios'
import React, { useEffect, useState } from 'react'

function Comments() {

    const [UserContact,setUserContact]=useState('')

    useEffect(()=>{
            const fetchData=async ()=>{
                const result =await axios.get(`${import.meta.env.VITE_API_URL}/user/displayUserContact`);
                setUserContact(result?.data?.data);
                console.log(result?.data?.data)
            }
            fetchData();
        },[])
    return (  
      
        <>
        <div className="bg-white h-full ">

            <h1 >COMMENTS:-</h1>
{
    Array.isArray(UserContact) && UserContact.length > 0?
    UserContact.map((i)=> (<><br/>
         <p>  Name : {i.name}</p><br/>
         <p>  Email : {i.email}</p><br/>
         <p>  Phone No : {i.phno}</p><br/>
         <p className='bg-amber-500'>  Comment : {i.comment}</p><br/>

         
    </>))
   
    :<>NOT COMMENTS</>
}
        </div>

        </>
    )
}

export default Comments
