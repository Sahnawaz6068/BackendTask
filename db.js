import 'dotenv/config';
import mongoose from 'mongoose';

export const connectionDB = async()=>{
    try{
        if(!process.env.DB_URL){
            throw new Error("DB_URL is not defined in env")
        }
        await mongoose.connect(process.env.DB_URL);
        console.log("MongoDB is connected");
    }
    catch(err){
        console.error("Connection fail");
        process.exit(1);
    }
}