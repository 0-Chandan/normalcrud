import { Response, Request } from "express";
import prisma from "../config/prisma";

// ✅ Create Task
export const createTask = async (req: Request, res: Response) => {
  try {
    const { title, description, status } = req.body;

    if (!title || !description || !status) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const task = await prisma.task.create({
      data: { title, description, status },
    });

    res.status(201).json({ message: "Task created successfully", task });
  } catch (error) {
    console.error("Error creating task:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// ✅ Get All Tasks
export const getTasks = async (req: Request, res: Response) => {
  try {
    const tasks = await prisma.task.findMany();
    res.status(200).json({ tasks });
  } catch (error) {
    console.error("Error fetching tasks:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// ✅ Get Task by ID
export const getTaskById = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "Invalid ID" });
    }

    const task = await prisma.task.findUnique({ where: { id } });
    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    res.status(200).json({ task });
  } catch (error) {
    console.error("Error fetching task by ID:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// ✅ Update Task
export const updateTask = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "Invalid ID" });
    }

    const { title, description, status } = req.body;
    if (!title || !description || !status) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const task = await prisma.task.update({
      where: { id },
      data: { title, description, status },
    });

    res.status(200).json({ message: "Task updated successfully", task });
  } catch (error) {
    console.error("Error updating task:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

// ✅ Delete Task
export const deleteTask = async (req: Request, res: Response) => {
  try {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      return res.status(400).json({ message: "Invalid ID" });
    }

    const task = await prisma.task.delete({ where: { id } });
    res.status(200).json({ message: "Task deleted successfully", task });
  } catch (error) {
    console.error("Error deleting task:", error);
    res.status(500).json({ message: "Internal server error" });
  }
};
