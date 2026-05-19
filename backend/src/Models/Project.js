import mongoose from "mongoose";
import ApiError from "../utils/ApiError.js";

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Please provide a title."],
      trim: true,
    },
    description: { type: String, maxlength: 1000, default: "", trim: true },
    status: {
      type: String,
      enum: ["active", "paused", "completed"],
      trim: true,
      default: "active",
    },
    deadline: Date,
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true },
);

projectSchema.pre("save", function () {
  if (!this.deadline) return;
  if (this.deadline < Date.now())
    throw new ApiError("Project deadline cannot be set in the past.", 400);
});

export default mongoose.model("Project", projectSchema);
