import express, { NextFunction, Request, Response } from "express";
import { Sequelize } from "sequelize-typescript";
import { appConfig } from "../Config/appConfig";
import postRouter from "./routes/post.route";
import { Comments } from "./models/Comments.model";
import { Post } from "./models/Post.model";
import commentRouter from "./routes/comment.route";
const app = express();
export const logger = (req: Request, res: Response, next: NextFunction) => {
    console.log("REQUEST:", req.method, req.url);
    next();
};
app.use(logger)

// error handling
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
    console.log("Ada error", err.message);
    res.status(500).json({ message: err.message });
    next();
})
app.use(express.json());
const sequelize = new Sequelize({
    username: appConfig.database.username,
    password: appConfig.database.password,
    host: appConfig.database.host,
    database: appConfig.database.database,
    port: appConfig.database.port,
    dialect: "postgres",
    models: [Post, Comments]
}
);
(async () => {
    await sequelize.authenticate();
    await sequelize.sync();
})();





app.use("/api", postRouter)
app.use("/api", commentRouter)

app.listen(appConfig.server.port, () => {
    console.log("Server started on port 3000");
});

