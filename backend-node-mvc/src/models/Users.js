import { BaseModel } from "./BaseModel.js";
import { pool } from "../db/pool.js";

export class UserModel extends BaseModel {
  static tableName = "users";
  static publicColumns = "id, name, email, status, created_at";

  static async getByEmail(email) {
    const { rows } = await pool.query("SELECT * FROM users WHERE email = $1", [
      email,
    ]);
    return rows[0] || null;
  }
}
