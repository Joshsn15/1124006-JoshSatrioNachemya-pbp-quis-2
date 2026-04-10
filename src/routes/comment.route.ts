import { Router } from "express";
import { CommentsController } from "../controllers/comments.controller";

const commentRouter : Router = Router();

commentRouter.get("/post-comment",CommentsController.getComments)
commentRouter.post("/post-comment",CommentsController.createComment)
commentRouter.get("/post-comment/:id", CommentsController.getCommentById)
commentRouter.put("/post-comment/:id", CommentsController.updateComment)
commentRouter.delete("/post-comment/:id", CommentsController.deleteComment)

export default commentRouter;

