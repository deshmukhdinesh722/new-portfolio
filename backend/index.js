import express, { json } from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import profileRouter from './routers/profile.route.js';
import qRouter from './routers/qualification.router.js';
import expRouter from './routers/exp.router.js';
import projectRouter from './routers/project.router.js';
import contactRouter from './routers/contact.router.js';
import userContactRouter from './routers/usercontact.router.js';
import displayProfileRouter from './routers/display.route.js';

const app=express();

dotenv.config({path:'.env'})

app.use(cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    allowedHeaders: ['Content-Type', 'Authorization', 'Cache-Control']
}));
app.use(json());

const db=async()=>{
try {
    await mongoose.connect(process.env.MONGODB_URI )
    .then(()=>{
        console.log("MONGODB CONNECTED");
        
    })
} catch (error) {
    console.log(error);
     s
}
}
db();

app.use('/admin',profileRouter);
app.use('/admin',qRouter);
app.use('/admin',expRouter);
app.use('/admin',projectRouter);
app.use('/admin',contactRouter);

app.use('/user',userContactRouter);
app.use('/user',displayProfileRouter);








app.listen(process.env.PORT,()=>{
    console.log("Server is running on PORT: ",process.env.PORT);
    
})