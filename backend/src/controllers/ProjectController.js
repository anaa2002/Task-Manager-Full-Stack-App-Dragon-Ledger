import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";
import Project from "../Models/Project.js";
import Task from "../Models/Task.js";
import {
  filterQuery,
  paginate,
  searchQuery,
  sortQuery,
} from "../utils/apiFeatures.js";

export const getAllProjects = asyncHandler(async (req, res) => {
  const query = { ...req.query };
  const { page, limit, search } = query;
  const skip = paginate(page, limit);
  const sort = sortQuery(query);
  const filterObj = filterQuery(query, ["title", "description"]);
  const projects = await Project.find({ ...filterObj, owner: req.user._id })
    .skip(skip)
    .limit(Number(limit) || 10)
    .sort(sort);

  const totalProjects = await Project.countDocuments({
    ...filterObj,
    owner: req.user._id,
  });
  res.status(200).json({
    status: "success",
    pagination: { page: page || 1, limit: limit || 10, totalProjects },
    results: projects.length,
    data: projects,
  });
});

export const getProjectById = asyncHandler(async (req, res) => {
  const project = await Project.findOne({
    _id: req.params.id,
    owner: req.user._id,
  });
  if (!project) throw new ApiError("No project found.", 404);
  res.status(200).json({ status: "success", data: project });
});

export const createProject = asyncHandler(async (req, res) => {
  const { title, description, status, deadline } = req.body;
  if (!title?.trim()) throw new ApiError("Title field is required.", 400);
  if (deadline && new Date(deadline) < new Date()) {
    throw new ApiError("Project deadline cannot be in the past.", 400);
  }
  const newProject = await Project.create({
    owner: req.user._id,
    title,
    description,
    status: status || "active",
    deadline,
  });

  res.status(201).json({
    status: "success",
    message: "Project created successfully.",
    data: newProject,
  });
});

export const updateProject = asyncHandler(async (req, res) => {
  const allowedFields = ["title", "description", "status", "deadline"];
  const updatedProject = {};
  allowedFields.forEach((field) => {
    if (req.body[field] !== undefined) updatedProject[field] = req.body[field];
  });

  if (req.body.deadline && new Date(req.body.deadline) < new Date()) {
    throw new ApiError("Project deadline cannot be in the past.", 400);
  }
  const project = await Project.findOneAndUpdate(
    {
      _id: req.params.id,
      owner: req.user._id,
    },
    updatedProject,
    { new: true, runValidators: true },
  );
  if (!project) throw new ApiError("project not found!", 404);
  res.status(200).json({
    status: "success",
    message: "Project updated successfully.",
    data: project,
  });
});

export const deleteProject = asyncHandler(async (req, res) => {
  const project = await Project.findOneAndDelete({
    _id: req.params.id,
    owner: req.user._id,
  });
  if (!project) throw new ApiError("No project found.", 404);
  // delete all tasks
  await Task.deleteMany({ project: req.params.id, owner: req.user._id });

  res.status(200).json({
    status: "success",
    message: "Project deleted successfully.",
    data: project,
  });
});

// ///////////////

export const getProjectWithTasks = asyncHandler(async (req, res) => {
  const project = await Project.findOne({
    _id: req.params.id,
    owner: req.user._id,
  });
  if (!project) throw new ApiError("No project found.", 404);
  const projectTasks = await Task.find({
    project: project._id,
    owner: req.user._id,
  });
  res.status(200).json({
    status: "success",
    results: projectTasks.length,
    data: { project, projectTasks },
  });
});
