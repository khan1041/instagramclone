


import express from "express";
import { isAuth } from "../middlewares/isAuth.js";
import {sendMessage, getAllMessages } from "../controller/messageControllers.js";
import {
  followOrUnfollow,
  register,
  loginUser,
  editProfile,
  getSuggestedUsers,
  getProfile,
  getMyProfile,

} from "../controller/userControllers.js";
import uploadFile from "../middlewares/multer.js";


const router = express.Router();


router.post("/reg", register);
router.post("/login",loginUser);
router.get("/profile", isAuth, getProfile);
router.get("/myProfile", isAuth, getMyProfile);
router.post("/follow/:id",isAuth,followOrUnfollow);
router.post("/edit",isAuth,uploadFile,editProfile);
router.get("/suggestions", isAuth, getSuggestedUsers);
router.post("/", isAuth, sendMessage);
router.get("/messages/:id", isAuth, getAllMessages);


export default router;























