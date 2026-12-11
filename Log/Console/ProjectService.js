import mongoose from "mongoose";
const projectServices = new mongoose.Schema({
  name: String,
  email: String,
  storeName: String,
  project_Services: {
    serviceName: Array,
    imagePath: Array,
    serviceDescription: Array,
  }
});
export default mongoose.model("project-services", projectServices);