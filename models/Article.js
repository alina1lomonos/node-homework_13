import mongoose from "mongoose";
const { Schema } = mongoose;

const articleSchema = new Schema({
  title: String,
  content: String,
  tags: [{ type: Schema.Types.ObjectId, ref: "Tag" }],
});

const Article = mongoose.model("Article", articleSchema);
export default Article;
