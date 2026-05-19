import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import Task from "../Models/Task.js";
import Project from "../Models/Project.js";
import { filterQuery, paginate, sortQuery } from "../utils/apiFeatures.js";
import mongoose from "mongoose";

export const getAllTasks = asyncHandler(async (req, res) => {
  const query = { ...req.query };
  const { page, limit } = query;
  const skip = paginate(page, limit);
  const sort = sortQuery(query);
  const filterObj = filterQuery(query, [
    "title",
    "content",
    "priority",
    "status",
  ]);
  const totalTasks = await Task.countDocuments({
    ...filterObj,
    owner: req.user._id,
  });
  const tasks = await Task.find({ ...filterObj, owner: req.user._id })
    .skip(skip)
    .limit(Number(limit) || 10)
    .sort(sort);

  res.status(200).json({
    status: "success",
    pagination: { page: page || 1, limit: limit || 10, results: tasks.length },
    totalTasks,
    data: tasks,
  });
});

export const getTaskById = asyncHandler(async (req, res) => {
  const task = await Task.findOne({ _id: req.params.id, owner: req.user._id });
  if (!task) throw new ApiError("Task not found.", 404);
  const project = await Project.findOne({
    _id: task.project,
    owner: req.user._id,
  });
  if (!project) throw new ApiError("Project does not exist.", 404);

  res.status(200).json({ status: "success", data: { project, task } });
});

export const createTask = asyncHandler(async (req, res) => {
  const { project, title, content, priority, status, dueDate } = req.body;
  if (!project) throw new ApiError("Project not found.", 404);
  if (!title?.trim()) throw new ApiError("Title is required.", 404);

  const existingProject = await Project.findOne({
    _id: project,
    owner: req.user._id,
  });
  if (!existingProject) throw new ApiError("Project not found.", 404);

  if (dueDate && new Date(dueDate) < new Date()) {
    throw new ApiError("Task due date cannot be in the past.", 400);
  }
  const task = await Task.create({
    owner: req.user._id,
    project,
    title,
    content,
    priority: priority || 3,
    status: status || "todo",
    dueDate,
  });
  res.status(201).json({
    status: "success",
    message: "Task created successfully.",
    data: { project, task },
  });
});

export const updateTask = asyncHandler(async (req, res) => {
  const allowedFields = ["title", "content", "priority", "status", "dueDate"];
  const taskToUpdate = {};
  allowedFields.forEach((field) => {
    if (req.body[field] !== undefined) {
      taskToUpdate[field] = req.body[field];
    }
  });

  if (req.body.dueDate && new Date(req.body.dueDate) < new Date()) {
    throw new ApiError("Task due date cannot be in the past.", 400);
  }

  const task = await Task.findOneAndUpdate(
    { _id: req.params.id, owner: req.user._id },
    taskToUpdate,
    {
      new: true,
      runValidators: true,
    },
  );

  if (!task) {
    throw new ApiError("Task not found.", 404);
  }

  const project = await Project.findOne({
    _id: task.project,
    owner: req.user._id,
  });

  if (!project) throw new ApiError("Project not found.", 404);

  res.status(200).json({
    status: "success",
    message: "Task updated successfully.",
    data: { task },
  });
});

export const deleteTask = asyncHandler(async (req, res) => {
  const task = await Task.findOneAndDelete({
    _id: req.params.id,
    owner: req.user._id,
  });
  if (!task) throw new ApiError("Task not found.", 404);
  const project = await Project.findOne({
    _id: task.project,
    owner: req.user._id,
  });
  if (!project) throw new ApiError("Project not found.", 404);
  res.status(200).json({
    status: "success",
    message: "Task deleted successfully.",
    data: { project, task },
  });
});
