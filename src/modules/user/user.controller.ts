import { Request, Response } from "express";
import { userServices } from "./user.service";




const createUser = async (req: Request, res: Response) => {
  const { name, email } = req.body;

  try {
    const result = await userServices.createUser(name, email);

    res.status(201).json({
      success: true,
      message: "User created successfully",
      data: result.rows[0],
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
}

const getUser = async (req: Request, res: Response) => {
  try {
    const result = await userServices.getUser() ;

    res.status(200).json({
      success: true,
      message: "Users retrieved successfully",
      data: result.rows,
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
}

const getSingleUser = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    // Type guard - Check if id exists
    if (!id) {
      return res.status(400).json({
        success: false,
        message: "User ID is required",
      });
    }
    
    // Now TypeScript KNOWS id is a string!
    const result = await userServices.getSingleUser(id);
    
    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "User retrieved successfully",
      data: result.rows[0],
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
}

const updateUser = async (req: Request, res: Response) => {
  try {
    // 1️⃣ Extract data from request
    const { id } = req.params;        // ✅ Get id from URL
    const { name, email } = req.body; // ✅ Get name, email from body
    
    // 2️⃣ Validate id exists
    if (!id) {
      return res.status(400).json({
        success: false,
        message: "User ID is required",
      });
    }
    
    // 3️⃣ Call service with all 3 parameters and await
    const result = await userServices.updateUser(name, email, id);
    //             ↑↑↑↑↑ await!                   ↑     ↑      ↑
    //                                          name  email   id
    
    // 4️⃣ Check if user was found
    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // 5️⃣ Success response
    res.status(200).json({
      success: true,
      message: "User updated successfully",
      data: result.rows[0],
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
}

const deleteUser = async (req: Request, res: Response) => {

    const {id} = req.params;

  try {
    const result = await userServices.userDelete(id);

    if (result.rowCount === 0) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "User deleted successfully",
      data: result.rows[0],
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
}



export const userControllers = {
      createUser,
      getUser,
      getSingleUser,
      updateUser,
      deleteUser



}