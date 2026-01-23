import { pool } from "../../config/db";

const createUser = async (name: string, email: string) => {
    const result = await pool.query(
          `INSERT INTO users (name, email) VALUES ($1, $2) RETURNING *`,
          [name, email]
        );
    
    return result;
};

const getUser = async () => {
    const result = await pool.query(`SELECT * FROM users`);
    return result;
};

const getSingleUser = async (id: string) => {
    const result = await pool.query(
      `SELECT * FROM users WHERE id = $1`,
      [Number(id)]
    );
    return result;
}

const updateUser = async(name: string, email: string, id: string) => {
    const result = await pool.query(
      `UPDATE users SET name = $1, email = $2, updated_at = NOW() WHERE id = $3 RETURNING *`,
      [name, email, Number(id)]
    );
    return result;

}

const userDelete = async (id: string) => {
    const result =  await pool.query(
      `DELETE FROM todos WHERE id = $1 RETURNING *`,
      [Number(id)]
    );
    return result;

}
// to do part starts here





export const userServices = {
    createUser,
    getUser,
    getSingleUser,
    updateUser,
    userDelete
}