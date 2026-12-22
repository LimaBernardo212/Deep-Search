import mongoose from "mongoose";
const projectDatas = new mongoose.Schema({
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
  projectType: String,
  description: String,
  starterDay: String,
  term: String,
  percentOfConclusion: Number,
  clientAccept: Boolean,
  storeAccept: Boolean,
  storePrice: Number,
  finished: Boolean,
  payed: Boolean,
  stripeId: String,
});
export default mongoose.model("project-datas", projectDatas);
