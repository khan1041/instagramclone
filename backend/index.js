

import express from 'express'
import dotenv from 'dotenv'
import connectDb from './db/dbconnection.js'
import { v2 as cloudinary } from "cloudinary"
//import { Chat } from "./models/ChatModel.js";
import { Chat } from './models/ChatModel.js'
import { isAuth } from "./middlewares/isAuth.js";
import { User } from './models/userModel.js'
//import { User } from "./models/userModel.js";
import { app, server } from "./socket/socket.js";
import authRoutes from './routes/authRoutes.js'
import axios from 'axios'
import cors from 'cors'
import path from "path";

const url = `http://localhost:5173/`;
const interval = 30000;

function reloadWebsite() {
  axios
    .get(url)
    .then((response) => {
      console.log(
        `Reloaded at ${new Date().toISOString()}: Status Code ${
          response.status
        }`
      );
    })
    .catch((error) => {
      console.error(
        `Error reloading at ${new Date().toISOString()}:`,
        error.message
      );
    });
}

setInterval(reloadWebsite, interval);

dotenv.config();

 cloudinary.config({ 
 cloud_name:process.env.CLOUD_NAME, 
 api_key:process.env. CLOUD_API_KEY, 
 api_secret:process.env.API_SECRET_KEY 
 // Click 'View API Keys' above to copy your API secret
}); 


//using middlewares
app.use(express.json());
app.use(
  cors({
    origin:true,
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
  })
);
//const port = process.env.PORT;

// to get all chats of user
app.get("/api/messages/chats", isAuth, async (req, res) => {
  try {
    const chats = await Chat.find({
      users: req.user._id,
    })
    .populate({
      path: "users", // <--- Populate the 'users' array field
      select: "username profilePicture", // <--- Select the fields from the USER model
    }); // The 'select' option is often better for multiple fields/options

    res.json(chats);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// to get all users
app.get("/api/user/all", isAuth, async (req, res) => {
  try {
    const users = await User.find({ _id: { $ne: req.user._id },
    }).select("-password");
  console.log(users)
    res.json(users);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

// importing routes
import userRoutes from "./routes/userRoutes.js";
//import authRoutes from "./routes/authRoutes.js";
import postRoutes from "./routes/postRoutes.js";
//import messageRoutes from "./routes/messageRoutes.js";


//using routes
//app.use("/api/auth", authRoutes);
 app.use("/api/user", userRoutes);
app.use("/api/post", postRoutes);
// app.use("/api/messages", messageRoutes);

// app.use(express.json({ limit: '50mb' })); 
// app.use(express.urlencoded({ extended: true, limit: '50mb' }));
// const __dirname = path.resolve();

const port = 4000;
server.listen(port, () => {
 console.log(`Server is running on http://localhost:${port}`);
  connectDb();
});