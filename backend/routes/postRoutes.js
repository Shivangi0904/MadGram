import express from "express";
import {
  addCommentToPost,
  createPost,
  deletePost,
  getPosts,
  toggleLikePost,
} from "../controllers/postController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import upload from "../middleware/uploadMiddleware.js";
import validateObjectId from "../middleware/validateObjectId.js";

const router = express.Router();

router.use(authMiddleware);
router.get("/", getPosts);
router.post("/", upload.single("image"), createPost);
router.delete("/:id", validateObjectId, deletePost);
router.post("/:id/like", validateObjectId, toggleLikePost);
router.post("/:id/comment", validateObjectId, addCommentToPost);

export default router;
