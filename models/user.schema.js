import mongoose from "mongoose"
const userSchema = new mongoose.Schema({
    name: String,
    email: { type: String, unique: true },
    password: String,
    address: String,
    latitude: Number,
    longitude: Number,
    status: { type: String, enum: ["active", "inactive"], default: "active" },
    register_at: { type: Date, default: Date.now },
    week_day: Number 
});

export default mongoose.model("User", userSchema);


