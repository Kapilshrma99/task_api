
import mongoose from "mongoose";
// we have to connect db here
const connectDB = async () => {
    try {
        console.log("Connecting to MongoDB...");
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB connected");
    }   catch (err) {   
        console.error(err.message);
        process.exit(1);
    }
};

export default connectDB;
