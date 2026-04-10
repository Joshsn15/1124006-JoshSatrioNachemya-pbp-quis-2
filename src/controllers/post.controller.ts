import { Request, Response } from "express";
import { Post } from "../models/Post.model";
import { Comments } from "../models/Comments.model";
export class PostController {
    static async getAllPost(req: Request, res: Response) {
        try {
            const post = await Post.findAll();
            res.json({
                data: post
            })
        } catch (error: any) {
            return res.status(500).json({
                message: error.message
            })
        }
    }

    static async createPost(req: Request, res: Response) {
        const payload = req.body
        const { title, content, username } = payload;

        if (!title) {
            return res.status(400).json({
                message: "title is required"
            })
        }
        if (!content) {
            return res.status(400).json({
                message: "content is required"
            })
        }
        if (!username) {
            return res.status(400).json({
                message: "username is required"
            })
        }

        try {
            await Post.create({
                title,
                content,
                username
            });
            res.json({
                success: true
            });
        } catch (error: any) {
            return res.status(500).json({
                message: error.message
            })
        }
    }
    

    static async getPostWithComment(req: Request, res: Response) {
        try {
            const id = req.params.id as string;
            const post = await Post.findByPk(id, {
                include: [{
                    model: Comments
                }]
            });
            if (!post) {
                return res.status(204).json({
                    message: "post not found"
                });
            }
            res.json({
                data: post
            });
        } catch (error: any) {
            res.status(500).json({
                message: error.message
            });
        }
    }

    static async updatePost(req: Request, res: Response) {
        const id = req.params.id as string;
        const payload = req.body;
        const { title, content } = payload;

        try {
            const post = await Post.findByPk(id);
            if (!post) {
                return res.status(404).json({
                    message: "post not found"
                })
            }
            await Post.update({
                title,
                content
            }, {
                where: {
                    id
                }
            })
            res.json({
                success: true
            })

        } catch (error: any) {
            return res.status(500).json({
                message: "error while updating Post"
            })
        }
    }

    static async deletePost(req: Request, res: Response) {
        const id = req.params.id;
        const post = await Post.findByPk(id as string);
        if (!post) {
            return res.status(404).json({
                message: "Post not found"
            });
        }
        try {
            await post.destroy(); // destroy untuk menghapus data dari database
            await post.update({
                deleted: true
            });
            res.json({
                success: true
            });
        } catch (error) {
            res.status(500).json({
                message: "Error occurred while deleting Post"
                
            });
        }
    }
}