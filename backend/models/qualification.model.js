import mongoose, { Schema } from "mongoose";

const qualificationSchema=new Schema(
    {
        
        degree:{
            type:String,
            required:true
            },
        institute:{
            type:String,
            required:true
        },
         location:{
            type:String,
            required:true
        }
        
    },
    {timestamps:true});


export const Qualification =mongoose.model("Qualification",qualificationSchema); 