import mongoose from "mongoose";
const projectZap = new mongoose.Schema({
  name: String,
  email: String,
  storeName: String,
  file: {
    fileName: String,
    nome: String,
    mime: String,
    sizeBytes: Number,
  },
  code: String,
  day: String,
  hour: String,
  message: String,
  side: String,
});
export default mongoose.model("project-messages", projectZap);