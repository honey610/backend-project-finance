import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import authRoutes from './routes/auth.routes.js';
import recordRoutes from './routes/record.routes.js';
import dashboardRoutes from './routes/dashboard.routes.js';
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000

app.use(express.json());
app.use('/api/auth', authRoutes);
app.use('/api/records', recordRoutes);
app.use('/api/dashboard', dashboardRoutes);


const start=async()=>{
try{
     app.listen(PORT,()=>{
        console.log(`Server is running on port ${PORT}`);
    });
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB");

   

}catch(err){
    console.log(err.errmsg);   
}
}

start();