import express from "express";
import { createTodo, deleteTodo, getTodo, getTodos, updateTodo } from "../controller/todo.controller.js";
import { userMiddleware } from "../middleware/auth.js";

const router = express.Router();

router.use(userMiddleware);

router.post("/", createTodo);
router.get("/", getTodos);
router.get("/:id", getTodo);
router.put("/:id", updateTodo);
router.delete("/:id", deleteTodo);

export default router;