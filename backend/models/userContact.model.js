import mongoose, { Schema } from "mongoose";

const userContactSchema=new Schema(
    {
        
        name:{
            type:String,
            required:true
            },
        email:{
            type:String,
            required:true
        },
        phno:{
            type:String,
            required:true
        },
        comment:{
            type:String,
            required:true
        }
        
    },
    {timestamps:true});


export const UserContact =mongoose.model("UserContact",userContactSchema); 