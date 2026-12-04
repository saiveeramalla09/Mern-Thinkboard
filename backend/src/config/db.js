import mongoose from "mongoose";


const ConnectBD = async ()=> {
    // Connect to MongoDB, then start server on port 8000
    await mongoose.connect("mongodb://127.0.0.1:27017/MERN-YT")
    .then(() => {
        console.log("MongoDB connected");
    })
    .catch((error) => console.log(error.message));
}

export default ConnectBD;