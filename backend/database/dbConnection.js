import mongoose from 'mongoose';

const connectDB = async () => {
    mongoose.connect('mongodb://127.0.0.1:27017/Casher').then(() => {
        console.log('MongoDB connected');
    }).catch((err) => {
        console.log('MongoDB connection error:', err);
    });

}

export default connectDB;   