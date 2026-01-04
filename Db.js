import mongoose from "mongoose";
const mongo_URL="mongodb+srv://jainshreyaaa17_db_user:shreya12@cluster0.4c4prj4.mongodb.net/"
const mongoConnection =()=>{
try {
    const connection= mongoose.connect(mongo_URL);
    console.log("database connected")
} catch (error) {
    console.log("error")
}
}
 export default mongoConnection;