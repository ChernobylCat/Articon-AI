import mongoose, { Schema } from "mongoose";

const StyleImageSchema = new Schema({
  url: {
    type: String,
  },
});

const StyleImageModel =
  mongoose.models.StyleImage || mongoose.model("StyleImage", StyleImageSchema);

export default StyleImageModel;
