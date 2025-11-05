import express from "express";
import {
  getAllPost,
  getPostById,
  createPost,
  updatePost,
  deletePost,
} from "./user.controller";
import { checkRole, checkToken } from "../../common/middleware/auth.middleware";

const router = express.Router();

router.get("/", getAllPost);
router.get("/:id", checkToken, getPostById);
router.post("/", checkToken, createPost);
router.put("/:id", checkToken, updatePost);
router.delete(
  "/:id",
  checkToken,
  checkRole("admin", "super_admin"),
  deletePost
);

export default router;
