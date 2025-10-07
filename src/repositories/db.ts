import { Collection, MongoClient, ObjectId } from "mongodb";
import dotenv from "dotenv";

dotenv.config();

export interface BlogMongoDb {
    _id?: ObjectId;
    title: string;
    content: string;
    author: string;
    createdAt?: Date;
}

const url = process.env.MONGODB_URI;

if (!url) throw new Error("MONGODB_URI is not defined");

const client = new MongoClient(url);

let blogCollection: Collection<BlogMongoDb>;

export const runDB = async () => {
    try {
        await client.connect();
        const db = client.db('testDB');
        blogCollection = db.collection<BlogMongoDb>("blogs");
        console.log("Connect successfully to server");
    } catch (e) {
        console.error("Don't connect to server");
        console.log(e);
        await client.close();
        throw e;
    }
};

export function getBlogCollection() {
    if (!blogCollection) throw new Error("Collection not initialized");
    return blogCollection;
}
