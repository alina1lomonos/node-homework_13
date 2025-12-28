import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import Publisher from "./models/Publisher.js";
import Magazine from "./models/Magazine.js";
import Tag from "./models/Tag.js";
import Article from "./models/Article.js";

dotenv.config();
const app = express();
app.use(express.json());

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));

app.get("/", (req, res) => {
  res.send("Server is working");
});

app.get("/test-relations", async (req, res) => {
  const publisher = await Publisher.create({
    name: "TechPub",
    location: "USA",
  });
  const magazine = await Magazine.create({
    title: "Science Today",
    issueNumber: 5,
    publisher: publisher._id,
  });

  const tag1 = await Tag.create({ name: "Science" });
  const tag2 = await Tag.create({ name: "Tech" });

  const article = await Article.create({
    title: "New Discovery",
    content: "Amazing content",
    tags: [tag1._id, tag2._id],
  });

  res.json({ publisher, magazine, tag1, tag2, article });
});

app.listen(3000, () => console.log("Server running → http://localhost:3000"));
