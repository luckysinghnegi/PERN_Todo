import { createTodo, getAllTodos, deleteTodo, updateTodo, getTodoById } from "../controllers/todo.controller.js";
import express from "express";

const router = express.Router();

router.post("/createTodo", createTodo);
router.get("/todos", getAllTodos);
router.get("/todos/:id", getTodoById);
router.delete("/deleteTodo/:id", deleteTodo);
router.put("/updateTodo/:id", updateTodo);

export default router;