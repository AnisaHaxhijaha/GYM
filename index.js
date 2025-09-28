const express = require('express');
const app = express();
const cookieParser = require("cookie-parser")
require('dotenv').config()

const PORT = process.env.PORT;

app.use(cookieParser());
app.use(express.json());

require('./DBConn/conn');

const GymRouter = require('./Routes/gym');
const MembershipRoutes = require('./Routes/membership');
const MemberRoutes = require('./Routes/member');

app.use('/auth',GymRouter);
app.use('/plans',MembershipRoutes);
app.use('/members',MemberRoutes);

app.get('/',(req,res)=>{
    res.send({"message":"Congrats your server is running anisa"})
})

app.listen(PORT,()=>{
    console.log(`Server is running on Port 4000`);
})