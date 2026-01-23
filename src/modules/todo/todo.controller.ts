
import { Request, Response } from "express";
import { todoServices } from "./todo.service";

const createTodo = async (req: Request, res: Response) => {
  try {
    const { user_id, title, description, due_date } = req.body;
    
    // Validate required fields
    if (!user_id || !title) {
      return res.status(400).json({
        success: false,
        message: "user_id and title are required",
      });
    }

    const result = await todoServices.createTodo(
      user_id,
      title,
      description,
      due_date
    );

    res.status(201).json({
      success: true,
      message: "Todo created successfully",
      data: result.rows[0],
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};


const getAllTodos = async (req: Request, res: Response) => {
  try {
    const result = await todoServices.getAllTodos();

    res.status(200).json({
      success: true,
      message: "Todos retrieved successfully",
      data: result.rows,
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
}

const getSingleTodos = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;  // ✅ Extract id
    
    if (!id) {  // ✅ Validate id
      return res.status(400).json({
        success: false,
        message: "Todo ID is required",
      });
    }
    
    const result = await todoServices.getSingleTodos(Number(id));  // ✅ Call with parameter!

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Todo not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Todo retrieved successfully",
      data: result.rows[0],
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

const updateTodos = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;  // ✅ Extract id first
    const { title, description, completed, due_date } = req.body;
    
    if (!id) {  // ✅ Validate id
      return res.status(400).json({
        success: false,
        message: "Todo ID is required",
      });
    }

    const result = await todoServices.updateTodo(
      Number(id),
      title,
      description,
      completed,
      due_date
    );

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Todo not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Todo updated successfully",
      data: result.rows[0],
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
};

const deleteTodo = async (req: Request, res: Response) => {
  try {
    const result = await todoServices.deleteTodo(Number(req.params.id));
    if (result.rowCount === 0) {
      return res.status(404).json({
        success: false,
        message: "Todo not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Todo deleted successfully",
      data: result.rows[0],
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
}



export const todoControllers = {
    createTodo,
    getAllTodos,
    getSingleTodos,
    updateTodos,
    deleteTodo

}