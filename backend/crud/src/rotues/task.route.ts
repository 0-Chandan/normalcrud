import { Router } from "express";
import { createTask,getTasks,getTaskById,updateTask,deleteTask } from "../controller/task.controller";

const taskRouter = Router();

taskRouter.post("/create", createTask);
taskRouter.get("/all", getTasks);
taskRouter.get("/:id", getTaskById);
taskRouter.put("/:id", updateTask);
taskRouter.delete("/:id", deleteTask);

export default taskRouter;