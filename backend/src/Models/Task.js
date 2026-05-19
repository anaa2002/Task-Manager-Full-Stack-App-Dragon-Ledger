import mongoose from "mongoose";
import validator from "validator";
import Project from "./Project.js";
import ApiError from "../utils/ApiError.js";

const taskSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, "Please provide a title."],
      trim: true,
    },
    content: {
      type: String,
      trim: true,
      default: "",
    },
    priority: {
      type: Number,
      min: 1,
      max: 5,
      default: 3,
    },
    status: {
      type: String,
      enum: ["todo", "in-progress", "done"],
      default: "todo",
    },
    dueDate: {
      type: Date,
    }, // I have to check with project because project.deadline >= task.dueDate
    project: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Project",
      required: true,
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true },
);

taskSchema.pre("save", function () {
  this.priority = Number(this.priority);
});

taskSchema.pre("save", async function () {
  if (!this.dueDate) return;

  const project = await Project.findById(this.project);

  if (!project) throw new ApiError("Project not found.", 404);

  if (!project.deadline) return;

  if (this.dueDate < Date.now())
    throw new ApiError("Task due cannot be set in the past.", 400);

  if (this.dueDate > project.deadline)
    throw new ApiError("Task due cannot be after the project deadline.", 400);
});

export default mongoose.model("Task", taskSchema);
