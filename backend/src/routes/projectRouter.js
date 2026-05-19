import express from "express";
import {
  createProject,
  deleteProject,
  getAllProjects,
  getProjectById,
  getProjectWithTasks,
  updateProject,
} from "../controllers/ProjectController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";

const projectRouter = express.Router();

projectRouter.use(authMiddleware);

projectRouter.route("/").get(getAllProjects).post(createProject);

projectRouter.get("/:id/tasks", getProjectWithTasks);

projectRouter
  .route("/:id")
  .get(getProjectById)
  .patch(updateProject)
  .delete(deleteProject);

export default projectRouter;
