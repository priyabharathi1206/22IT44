const mongoose=require('mongoose');
const connectdb =async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URI
        );
        console.log('Mongodb  is connected');
    }catch(error){
        console.error("Mongodb is not connected",error.message);
        process.exit(1);
    }
};
module.exports=connectdb;