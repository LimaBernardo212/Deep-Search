import mongoose from "mongoose";
const ads = new mongoose.Schema({
        modules: Array,
    })
    export default mongoose.model("AdsDatas", ads);