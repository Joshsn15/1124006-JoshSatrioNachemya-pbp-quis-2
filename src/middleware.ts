
import express, { NextFunction ,Request, Response} from "express"
import { appConfig } from "../Config/appConfig";
const app = express()

app.use(express.json())

// test
app.use((req, res, next) => {
    console.log("REQUEST MASUK:", req.method, req.url);
    next();
});

export const logger = (req: Request, res: Response, next: NextFunction) => {
    console.log("REQUEST:", req.method, req.url);
    next();
};

// middleware (selesai)
app.use('/', (req, res, next) => {
    console.log('request selesai');
    next();
})


// error handling
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
    console.log("Ada error", err.message);
    res.status(500).json({ message: err.message });
    next();
})




const PORT = appConfig.server.port;
app.listen(PORT, () => {
    console.log("Server started!");
})