import mongoose from "mongoose"
export const connectDB = async () =>{
    try{
        await mongoose.connect(process.env.MONGO_URI)
        console.log("Data base is connected!");


       
    } catch(err){
        console.error("Lost Connection With DB" , err)
        process.exit(1);
            
    }
}