import { Router } from "express";
import { auth } from "../middleware/auth";
import { getTasks, addTask, updateTask, deleteTask } from "../controllers/task.controller";

const router = Router();

router.use(auth);

router.get("/", getTasks);
router.post("/", addTask);
router.put("/:id", updateTask);
router.delete("/:id", deleteTask);

export default router;
