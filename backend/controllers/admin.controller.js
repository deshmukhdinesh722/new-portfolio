import { Contact } from "../models/contact.model.js";
import { Exp } from "../models/exp.model.js";
import { Profile } from "../models/profile.model.js";
import { Project } from "../models/project.model.js";
import { Qualification } from "../models/qualification.model.js";
import { UserContact } from "../models/userContact.model.js";


const updateProfile= async(req,res)=>{
    try {
        const {profile}=req.body;

        if(!profile){
            console.log("Enter Profile");
            
        }

       await Profile.updateOne({
            profile:profile
        })

    

     
        console.log("ok");
        
        
        return res.json({
            sucess:true,
            msg:"Profile updated"
        })
    } catch (error) {
        console.log(error.message);
        
    }
}

const addQ=async(req,res)=>{
    try {
        const{degree,institute,location}=req.body;

        if(!degree && !institute && !location){
            console.log("ERROR");
            
        }

        const addQ=await new Qualification({
            degree:degree,
            institute:institute,
            location:location
        })
        addQ.save();

        res.json({
            sucess:true,
            message:"Q ADDED"
        })

    } catch (error) {
        
    }
}

const addExp=async(req,res)=>{
    try {
        const{position,company,duration}=req.body;

        if(!position && !company && !duration){
            console.log("ERROR");
            
        }

        const addExp=await new Exp({
            position:position,
            company:company,
            duration:duration
        })
        addExp.save();

        res.json({
            sucess:true,
            message:"EXP ADDED"
        })

    } catch (error) {
        
    }
}

const addProject=async(req,res)=>{
try {
    const {prName,Technoloies}=req.body;
    if(!prName && !Technoloies){
        console.log("ERROR");
        
    }

    const addProject=await new Project({
        prName:prName,
        Technoloies:Technoloies
    })
    addProject.save();

    res.json({
        success:"true",
        message:"Project added"
    })
} catch (error) {
    console.log(error.message);
    
}
}

const updateContact=async(req,res)=>{
    try {
        const {email,phno}=req.body;
        if(!email && !phno){
            console.log("ERROR");
            
        }

        await Contact.updateOne({
            email:email,phno:phno
        })

        return res.json({
            sucess:true,
            msg:"contact updated"
        })
    } catch (error) {
        console.log(error);
        
    }
}

const displayUserContact=async(req,res)=>{
    try {
        const data=await UserContact.find();

        return res.json({
            success:"true",
            data:data
        })
    } catch (error) {
        console.log(error);
        
    }
}
export {updateProfile,addQ,addExp,addProject,updateContact,displayUserContact}

