import mongoose, { Schema } from "mongoose";

const projectSchema=new Schema(
    {
        
        prName:{
            type:String,
            required:true
            },
        Technoloies:{
            type:String,
            required:true
        }
        
    },
    {timestamps:true});


export const Project =mongoose.model("Project",projectSchema); 