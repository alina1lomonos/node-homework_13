import mongoose from "mongoose";
const { Schema } = mongoose;

const magazineSchema = new Schema({
  title: String,
  issueNumber: Number,
  publisher: {
    type: Schema.Types.ObjectId,
    ref: "Publisher",
  },
});

const Magazine = mongoose.model("Magazine", magazineSchema);
export default Magazine;
