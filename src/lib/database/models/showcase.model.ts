import mongoose, { Schema } from "mongoose";

const ShowcaseSchema = new Schema({
  url: {
    type: String,
  },
});

const ShowcaseModel =
  mongoose.models.Showcase || mongoose.model("Showcase", ShowcaseSchema);

export default ShowcaseModel;
