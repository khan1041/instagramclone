

import express from "express";
import { isAuth } from "../middlewares/isAuth.js";

import { addNewPost,getAllPosts,likePost,dislikePost,addComment,getAllComments,bookmarkPost } from "../controller/postControllers.js";

import uploadFile from "../middlewares/multer.js";

const router = express.Router();

router.post("/new", isAuth, uploadFile,addNewPost);
router.get("/all", getAllPosts);
router.post("/like/:id", isAuth, likePost);
router.post("/dislike/:id", isAuth, dislikePost);
router.post("/comment/:id", isAuth, addComment);
router.get("/comments/:id", getAllComments);
router.post("/bookmark/:id", isAuth, bookmarkPost);
export default router;