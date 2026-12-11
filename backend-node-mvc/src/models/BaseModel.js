import { pool } from "../db/pool.js";

export class BaseModel {
  static tableName = "";
  static publicColumns = "*";

  static async getAll() {
    const { rows } = await pool.query(
      `SELECT ${this.publicColumns} FROM ${this.tableName} ORDER BY id DESC`,
    );
    return rows;
  }

  static async getById(id) {
    const { rows } = await pool.query(
      `SELECT ${this.publicColumns} FROM ${this.tableName} WHERE id = $1`,
      [id],
    );
    return rows[0] || null;
  }

  static async create(data) {
    const fields = Object.keys(data);
    const values = Object.values(data);
    const placeholders = fields.map((_, index) => `$${index + 1}`).join(", ");

    const { rows } = await pool.query(
      `INSERT INTO ${this.tableName} (${fields.join(", ")})
       VALUES (${placeholders})
       RETURNING ${this.publicColumns}`,
      values,
    );
    return rows[0];
  }

  static async update(id, data) {
    const fields = Object.keys(data);
    const values = Object.values(data);

    const setClause = fields
      .map((field, index) => `${field} = $${index + 1}`)
      .join(", ");

    const { rows } = await pool.query(
      `UPDATE ${this.tableName}
       SET ${setClause}
       WHERE id = $${fields.length + 1}
       RETURNING ${this.publicColumns}`,
      [...values, id],
    );
    return rows[0] || null;
  }

  static async delete(id) {
    const { rowCount } = await pool.query(
      `DELETE FROM ${this.tableName} WHERE id = $1`,
      [id],
    );
    return rowCount > 0;
  }
}
