import mongoose from "mongoose";

const cardSchema = new mongoose.Schema({
  code: { type: String, required: true, unique: true },
  createdAt: { type: Date, default: Date.now },
  validUntil: { type: Date, required: true },
  used: { type: Boolean, default: false },
  deviceId: { type: String },
  dataUsed: { type: Number, default: 0 },
  dataLimit: { type: Number, default: 1024 }
});

export default mongoose.model("Card", cardSchema);