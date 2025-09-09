import mongoose from "mongoose";

const workerSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },
  category: { type: mongoose.Schema.Types.ObjectId, ref: "Category", required: true },
  title: { type: String, default: "" },
  bio: { type: String, default: "" },
  address: { type: String, default: "" },
  price: { type: Number, required: true },
  priceUnit: { type: String, enum: ["hour", "day", "job"], default: "hour" },
  experienceYears: { type: Number, default: 0 },
  isAvailable: { type: Boolean, default: true },
  rating: { type: Number, default: 0 },
  ratingCount: { type: Number, default: 0 }
}, { timestamps: true });

// ✅ Prevent OverwriteModelError
export default mongoose.models.Worker || mongoose.model("Worker", workerSchema);
