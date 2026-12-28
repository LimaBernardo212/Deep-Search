import mongoose from "mongoose";
const projectControl = new mongoose.Schema({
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
  versionDescription: String,
  projectType: String,
  versionDay: String,
  day: String,
  hour: String,
  storePrice: Number,
  side: String,
});
export default mongoose.model("project-control", projectControl);