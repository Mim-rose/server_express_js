import express, { Request, Response } from "express";
import config from "./config";
import initDB from "./config/db";
import logger from "./middleware/logger";
import { userRoutes } from "./modules/user/user.routes";
import { userControllers } from "./modules/user/user.controller";
import { todoRoutes } from "./modules/todo/todo.routes";
import { todoControllers } from "./modules/todo/todo.controller";

const app = express();
const port = config.port;

// ======================
// Middleware
// ======================
app.use(express.json());
app.use(logger);

// ======================
// Test Route
// ======================
app.get("/", (req: Request, res: Response) => {
  res.send("Hello Express + TS");
});

// ======================
// USERS CRUD
// ======================
// Option 1: Use modular routes (RECOMMENDED - cleaner approach)
// app.use("/users", userRoutes);

// Option 2: Define routes inline (useful for learning/debugging)
// Create user
app.post("/users", userControllers.createUser);

// Get all users
app.get("/users", userControllers.getUser);

// Get single user
app.get("/users/:id", userControllers.getSingleUser);

// Update user
app.put("/users/:id", userControllers.updateUser);

// Delete user
app.delete("/users/:id", userControllers.deleteUser);

// ======================
// TODOS CRUD
// ======================
// Option 1: Use modular routes (RECOMMENDED - cleaner approach)
// app.use("/todos", todoRoutes);

// Option 2: Define routes inline (useful for learning/debugging)
// Create todo
app.post("/todos", todoControllers.createTodo);

// Get all todos
app.get("/todos", todoControllers.getAllTodos);

// Get single todo
app.get("/todos/:id", todoControllers.getSingleTodos);

// Update todo
app.put("/todos/:id", todoControllers.updateTodos);

// Delete todo
app.delete("/todos/:id", todoControllers.deleteTodo);

// ======================
// 404 Handler
// ======================
app.use((req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    message: "Route not found",
    path: req.path,
  });
});

// ======================
// Start Server
// ======================
initDB().then(() => {
  app.listen(port, () => {
    console.log("Server running on", port);
  });
});