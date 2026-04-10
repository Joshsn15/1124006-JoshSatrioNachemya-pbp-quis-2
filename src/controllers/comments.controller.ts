import { Comments } from "../models/Comments.model";
import { Request, Response } from "express";

export class CommentsController {
    static async getComments(req: Request, res: Response) {
        try {
            const comments = await Comments.findAll();
            res.json(comments);
        } catch (error: any) {
            return res.status(500).json({
                message: error.message
            });
        }
    }

    static async createComment(req: Request, res: Response) {
        const { postId, username, content } = req.body;

        if (!postId) {
            return res.status(400).json({
                message: "postId is required"
            });
        }
        if (!username) {
            return res.status(400).json({
                message: "username is required"
            });
        }
        if (!content) {
            return res.status(400).json({
                message: "content is required"
            });
        }

        try {
            await Comments.create({
                postId,
                username,
                content
            });
            res.json({
                success: true
            });
        } catch (error: any) {
            return res.status(500).json({
                message: error.message
            });
        }
    }

    static async getCommentById(req: Request, res: Response) {
        const id = req.params.id as string;
        try {
            const comment = await Comments.findByPk(id);
            if (!comment) {
                return res.status(404).json({
                    message: "Comment not found"
                });
            }
            res.json(comment);
        } catch (error: any) {
            return res.status(500).json({
                message: error.message
            });
        }
    }

    static async updateComment(req: Request, res: Response) {
        const id = req.params.id as string;
        const { content } = req.body;

        if (!content) {
            return res.status(400).json({
                message: "content is required"
            });

        }
        try {
            const comment = await Comments.findByPk(id);
            if (!comment) {
                return res.status(204).json({
                    message: "Comment not found"
                });
            }
            await comment.update({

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
                message: error.message
            });
        }
    }

    static async deleteComment(req: Request, res: Response) {
        const id = req.params.id as string;
        try {
            const comment = await Comments.findByPk(id);
            if (!comment) {
                return res.status(404).json({
                    message: "Comment not found"
                });
            }
            await comment.update({
                deleted: true
            });
            res.json({
                success: true
            });
        } catch (error: any) {
            return res.status(500).json({
                message: error.message
            });
        }
    }
}