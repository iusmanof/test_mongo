import express, { Request, Response } from "express";
import dotenv from "dotenv";
import { runDB, getBlogCollection } from "./repositories/db";

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

// Роуты
app.get("/blogs", async (req: Request, res: Response) => {
    try {
        const blogsCollection = getBlogCollection(); // теперь здесь, после подключения
        const blogs = await blogsCollection.find({}).toArray();
        res.json(blogs);
    } catch (error) {
        res.status(500).json({ message: "Error fetching blogs" });
    }
});

app.get("/", (req: Request, res: Response) => {
    res.send("test mongo");
});

const startApp = async () => {
    await runDB();

    app.listen(port, () => {
        console.log(`App listening on port ${port}`);
    });
};

startApp();

export default app;
