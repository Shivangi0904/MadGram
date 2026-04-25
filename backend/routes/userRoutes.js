import express from "express";
import { getMyProfile, getUserProfile, getUsers } from "../controllers/userController.js";
import authMiddleware from "../middleware/authMiddleware.js";
import validateObjectId from "../middleware/validateObjectId.js";

const router = express.Router();

router.use(authMiddleware);
router.get("/", getUsers);
router.get("/me", getMyProfile);
router.get("/:id", validateObjectId, getUserProfile);

export default router;
