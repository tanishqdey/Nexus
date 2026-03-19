import mongoose from "mongoose";

const DbConnect = async()=>{
try{
 const connectionDetails = await mongoose.connect(process.env.MONGODB_URI)

if(connectionDetails){
    console.log("MongoDb connected successfully !")
    console.log(`Host is : ${connectionDetails.connection.host}`)
}
}
catch(error){
    console.log("MongoDb connection failed !")
    console.log(error)
}


}


export {DbConnect}