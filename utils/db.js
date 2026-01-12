import mongoose from 'mongoose';
 import dotenv from 'dotenv';

dotenv.config();


    const db = ()=>{    
     mongoose.connect(process.env.MONGODB_URL,{})
    .then(()=>{
        console.log('Badhai ho! MongoDB connected successfully');
    })
    .catch((error)=>{
        console.log('Error while connecting to MongoDB', error);
        throw error;
    })
}

export default db;