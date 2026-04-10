
import { Router } from "express";
import { PostController} from "../controllers/post.controller";

const router : Router = Router();

router.get("/post",PostController.getAllPost)
router.post("/post",PostController.createPost)
router.get("/post/:id",PostController.getPostWithComment)
router.put("/post/:id",PostController.updatePost)
router.delete("/post/:id",PostController.deletePost)

export default router;