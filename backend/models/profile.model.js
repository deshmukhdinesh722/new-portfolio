import mongoose, { Schema } from "mongoose";

const profileSchema=new Schema(
    {
        
        profile:{
            // value:"Motivated and detail-oriented Software Developer with hands-on experience in full-stack development, AI integration, and responsive web design. Adept at building scalable web applications using MERN stack and deploying projects on cloud.",
            type:String,
            // value:"Motivated and detail-oriented Software Developer with hands-on experience in full-stack development, AI integration, and responsive web design. Adept at building scalable web applications using MERN stack and deploying projects on cloud.",
           
            required:true
            },
      
        
    },
    {timestamps:true});


export const Profile =mongoose.model("Profile",profileSchema); 