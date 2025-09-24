const express = require('express');
const dotenv = require('dotenv').config();
const dbConnect = require('./config/dbconnect');
const authRoutes = require('./routes/authRoutes');
const userRoutes = require('./routes/userRoutes');
// const bcrypt = require("bcryptjs");

dbConnect();

const app = express();

//middlewares
app.use(express.json());
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);


//routes

//start the server


const PORT = process.env.PORT || 7000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});