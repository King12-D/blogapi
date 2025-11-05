import type { Request, Response } from "express";
import Post from "../schema/post.schema";
import { asyncWrapper } from "../../common/utils";

//Get all post
export const getAllPost = asyncWrapper(async (req: Request, res: Response) => {
  const post = await Post.find();
  if (!post || post.length === 0)
    return res.status(404).json({ message: "No post created" });
  return res.status(200).json(post);
});

//Get post by id
export const getPostById = asyncWrapper(async (req: Request, res: Response) => {
  const { id } = req.params;
  const post = await Post.findById(id);
  if (!post) return res.status(404).json({ message: "Error, post not found" });
  return res.status(200).json(post);
});

//Create a post
export const createPost = asyncWrapper(async (req: Request, res: Response) => {
  const post = new Post(req.body);
  await post.save();
  return res.status(201).json(post);
});

//Update post
export const updatePost = asyncWrapper(async (req: Request, res: Response) => {
  const { id } = req.params;
  const post = await Post.findByIdAndUpdate(id, req.body, {
    new: true,
  });
  return res.status(201).json(post);
});

//Delete post
export const deletePost = asyncWrapper(async (req: Request, res: Response) => {
  const { id } = req.params;
  const post = await Post.findByIdAndDelete(id);
  res.status(200).json({ message: "Post deleted successfully" });
  if (!post)
    return res
      .status(404)
      .json({ message: "Error deleting post, no such post found" });
});
