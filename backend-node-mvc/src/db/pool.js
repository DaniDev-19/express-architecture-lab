import pg from "pg";
import dotenv from "dotenv";

dotenv.config();

const { Pool } = pg;

const dbUrl = process.env.DATABASE_URL;

if (!dbUrl) {
    console.error("Error: La variable DATABASE_URL no está definida en el archivo .env");
    process.exit(1);
}

export const pool = new Pool({
    connectionString: dbUrl 
});

async function conexPool() {
    try {
        const request = await pool.query("SELECT NOW()");
        console.log("Conexión establecida con PostgreSQL:", request.rows[0].now);
    } catch (error) {
        console.error("No se logró establecer una conexión hacia PostgreSQL:", error.message);
        process.exit(1); 
    }
}

export default conexPool;
