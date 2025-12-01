import { prisma } from "../config/prisma";
import { Request, Response } from "express";

export const getTasks = async (req: any, res: Response) => {
  const tasks = await prisma.task.findMany({ where: { userId: req.userId } });
  res.json(tasks);
};

export const addTask = async (req: any, res: Response) => {
  const { title } = req.body;
  const task = await prisma.task.create({ data: { title, userId: req.userId } });
  res.json(task);
};

export const updateTask = async (req: any, res: Response) => {
  const { id } = req.params;
  const { title, completed } = req.body;
  const task = await prisma.task.update({
    where: { id: Number(id) },
    data: { title, completed }
  });
  res.json(task);
};

export const deleteTask = async (req: any, res: Response) => {
  const { id } = req.params;
  await prisma.task.delete({ where: { id: Number(id) } });
  res.json({ message: "Task deleted" });
};
