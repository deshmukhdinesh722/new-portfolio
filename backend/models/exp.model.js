import mongoose, { Schema } from "mongoose";

const expSchema=new Schema(
    {
        
        position:{
            type:String,
            required:true
            },
        company:{
            type:String,
            required:true
        }
        ,
        duration:{
                        type:String,
            required:true

        }
        
    },
    {timestamps:true});


export const Exp =mongoose.model("Exp",expSchema); 