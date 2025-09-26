import { Request, Response } from "express";
import { PostServices } from "./post.services";

const getBlogStat = async (req: Request, res: Response) => {
  try {
    const result = await PostServices.getBlogStat();
    res.status(201).json(result);
  } catch (error) {
    res.status(500).json(error);
  }
};

const createPost = async (req: Request, res: Response) => {
  try {
    const payload = req.body;
    const result = await PostServices.createPost(payload);
    res.status(201).json(result);
  } catch (error) {
    res.status(500).json(error);
  }
};

const getAllPosts = async (req: Request, res: Response) => {
  try {
    const page = Number(req.query.page) || 1;
    const limit = Number(req.query.page) || 10;
    const search = (req.query.search as string) || '';
    const isFeatured = req.query.isFeatured ? req.query.isFeatured === "true" : undefined;
    const tags = req.query.tags ? (req.query.tags as string).split(",") : [];
    const result = await PostServices.getAllPosts({page, limit, search, isFeatured, tags});
    res.json(result);
  } catch (error) {
    res.status(500).json(error);
  }
};
const getPostById = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    const result = await PostServices.getPostById(Number(id));
    res.json(result);
  } catch (error) {
    res.status(500).json(error);
  }
};
const updatePost = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    const payload = req.body;
    const result = await PostServices.updatePost(Number(id), payload);
    res.json(result);
  } catch (error) {
    res.status(500).json(error);
  }
};
const deletePost = async (req: Request, res: Response) => {
  try {
    const id = req.params.id;
    const result = await PostServices.deletePost(Number(id));
    res.json(result);
  } catch (error) {
    res.status(500).json(error);
  }
};
export const PostController = {
  getBlogStat,
  createPost,
  getPostById,
  getAllPosts,
  updatePost,
  deletePost,
};
