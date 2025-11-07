// require('dotenv').config({ path: '../.env' });
// const express=require('express');

// const dbConnect=require('./config/dbConnect');
// const authRoutes=require('./routes/authRoutes');
// const userRoutes=require('./routes/userRoutes');
// const postRoutes = require('./routes/postRoutes');




// //Connect to database
// dbConnect();

// const cors = require('cors'); // Install with: npm install cors

// const app = express();

// // Enable CORS for all routes and origins
// app.use(cors());

// //Middleware
// app.use(express.json());

// //Routes
// app.use('/api/auth', authRoutes);
// app.use('/api/users', userRoutes);
// app.use('/api/posts', postRoutes);

// //Start the server
// const PORT=process.env.PORT || 7002;

// app.listen(PORT,()=>{
// console.log(`Server is running on port ${PORT}`);
// });

import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI;

// Connect to MongoDB
mongoose
  .connect(MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// Example route
app.get("/", (req, res) => {
  res.send("Backend is running and connected to MongoDB!");
});

app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
