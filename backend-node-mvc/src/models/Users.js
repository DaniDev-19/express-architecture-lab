import { pool } from "../db/pool.js";

export class UserModel {
  static async getAll() {
    const { rows } = await pool.query(
      "SELECT id, name, email, status, created_at FROM users ORDER BY id DESC",
    );
    return rows;
  }

  static async getById(id) {
    const { rows } = await pool.query(
      "SELECT id, name, email, status, created_at FROM users WHERE id = $1",
      [id],
    );
    return rows[0] || null;
  }

  static async getEmail(email) {
    const { rows } = await pool.query("SELECT * FROM users WHERE email = $1", [
      email,
    ]);
    return rows[0] || null;
  }

  static async createUser({ name, email, password, status = true }) {
    const { rows } = await pool.query(
      "INSERT INTO users (name, email, password, status) VALUES($1, $2, $3, $4) RETURNING id, name, email, status, created_at",
      [name, email, password, status],
    );
    return rows[0];
  }

  static async updateUser(id, data) {
    const fields = Object.keys(data);
    const values = Object.values(data);

    const setClause = fields
      .map((field, index) => `${field} = $${index + 1}`)
      .join(", ");

    const { rows } = await pool.query(
      `UPDATE users SET ${setClause} WHERE id = $${fields.length + 1} RETURNING id, name, email, status, created_at`,
      [...values, id],
    );
    return rows[0] || null;
  }

  static async deleteUser(id) {
    const { rowsCount } = await pool.query("DELETE FROM users WHERE id = $1", [
      id,
    ]);
    return rowsCount > 0;
  }
}
