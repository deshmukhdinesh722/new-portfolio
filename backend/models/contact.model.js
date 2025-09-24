import mongoose, { Schema } from "mongoose";

const contactSchema=new Schema(
    {
        
        email:{
            type:String,
            required:true
            },
        phno:{
            type:String,
            required:true
        }
        
    },
    {timestamps:true});


export const Contact =mongoose.model("Contact",contactSchema); 