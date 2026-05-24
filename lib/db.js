import mongoose from "mongoose";
export const ConnectDB = async () => {
    if (mongoose.connection.readyState >= 1) {
        return;
    }   
    try {
        await mongoose.connect(process.env.DATABASE_URL);
        console.log("Connected to MongoDB");
    } catch (error) {
        console.error("Error connecting to MongoDB:", error);
        throw error;
    }       
};
