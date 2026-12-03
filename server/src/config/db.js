import mongoose from "mongoose";

let cached = global._mongoose;
if (!cached) {
    cached = global._mongoose = { conn: null, promise: null };
}

const connectDatabase = async() => {
    if (cached.conn) return cached.conn;

    if (!process.env.MONGO_URI) {
        throw new Error("MONGO_URI is not defined");
    }

    if (!cached.promise) {
        cached.promise = mongoose
            .connect(process.env.MONGO_URI, {
                bufferCommands: false,
                serverSelectionTimeoutMS: 8000,
            })
            .then((m) => {
                console.log(`MongoDB connected: ${m.connection.host}`);
                return m;
            });
    }

    try {
        cached.conn = await cached.promise;
    } catch (error) {
        cached.promise = null; // allow retry on next request
        console.error("MongoDB connection failed:", error.message);
        throw error;
    }

    return cached.conn;
};

export default connectDatabase;