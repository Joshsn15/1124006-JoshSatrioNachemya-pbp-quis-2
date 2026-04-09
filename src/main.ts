import express from "express";
import { Sequelize } from "sequelize-typescript";
import { appConfig } from "../Config/appConfig";
import { Books } from "./models/Books.model";
import { User } from "./models/User.model";

const app = express();
app.use(express.json());

const sequelize = new Sequelize({
    username: appConfig.database.username,
    password: appConfig.database.password,
    host: appConfig.database.host,
    database: appConfig.database.database,
    port: appConfig.database.port,
    dialect: "postgres",
    models: [Books, User]
}
);
sequelize.authenticate();
sequelize.sync;

const BooksRoute = express.Router()

app.use("/", BooksRoute)

BooksRoute.get("/", async (req, res) => {
    try {
        const records = await Books.findAll() // findAll untuk mengambil semua data dari tabel Buku
        res.json({
            records
        });
    } catch (error) {
        res.status(500).json({
            message: "Error occurred while fetching buku"
        });
    }
});


BooksRoute.post("/User", async (req, res) => {
    const payload = req.body
    const { name } = payload
    if(!name){
        res.status(400).json({
            message: "Name is required"
        });
    }
    try {
        const user = await User.create({
            name
        });
        res.json({
            record: user
        });
    } catch (error : any) {
        res.status(500).json({
            message: error.message
        });
    }
})

BooksRoute.post("/Books", async (req, res) => {
    const payload = req.body;
    const { contoh_enum, pemilikId } = payload;
    try {
        const buku = await Books.create({
            contoh_enum,
            pemilikId
        });
        res.json({
            record: buku
        });
    } catch (error) {
        res.status(500).json({
            message: "Error occurred while creating buku"
        });
    }
})

app.listen(appConfig.server.port, () => {
    console.log("Server started on port 3000");
});