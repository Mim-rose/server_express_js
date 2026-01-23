import express from 'express';
import { todoControllers } from './todo.controller';

const router = express.Router();

router.post("/", todoControllers.createTodo);
router.get("/", todoControllers.getAllTodos);
router.get("/:id", todoControllers.getSingleTodos);
router.put("/:id", todoControllers.updateTodos);
router.delete("/:id", todoControllers.deleteTodo);

export const todoRoutes = router;