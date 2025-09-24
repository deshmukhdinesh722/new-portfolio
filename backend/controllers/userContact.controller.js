import { UserContact } from "../models/userContact.model.js";

import { Profile } from "../models/profile.model.js";
import { Qualification } from "../models/qualification.model.js";
import { Exp } from "../models/exp.model.js";
import { Project } from "../models/project.model.js";
import { Contact } from "../models/contact.model.js";


const addUserContact=async(req,res)=>{
    try {
        const{email,name,phno,comment}=req.body;

        if(!email && !name && !phno && !comment){
            console.log("ERROR");
            
        }

        const addUserContact=await new UserContact({
            email:email,
            name:name,
            phno:phno,
            comment:comment
        })
        addUserContact.save();

        res.json({
            sucess:true,
            message:"USer Comment added"
        })

    } catch (error) {
        
    }
    
}

const displayProfile=async(req,res)=>{
try {
    const data=await Profile.find();

    res.json({
        sucess:true,
        data:data
    })
} catch (error) {
    console.log(error);
    
}
}

const displayQ=async(req,res)=>{
try {
    const data=await Qualification.find();

    res.json({
        sucess:true,
        data:data
    })
} catch (error) {
    console.log(error);
    
}
}

const displayExp=async(req,res)=>{
try {
    const data=await Exp.find();

    res.json({
        sucess:true,
        data:data
    })
} catch (error) {
    console.log(error);
    
}
}

const displayProject=async(req,res)=>{
try {
    const data=await Project.find();

    res.json({
        sucess:true,
        data:data
    })
} catch (error) {
    console.log(error);
    
}
}
const displayContact=async(req,res)=>{
try {
    const data=await Contact.find();

    res.json({
        sucess:true,
        data:data
    })
} catch (error) {
    console.log(error);
    
}
}
export {addUserContact,displayProfile,displayQ,displayExp,displayProject,displayContact}

