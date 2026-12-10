import app from "./app.js";
import conexPool from "./db/pool.js";

const PORT = process.env.PORT || 3000;
const mode = process.env.NODE_ENV || "deveploment";
const direction = process.env.DIRECTION || `http://localhost:`+`${PORT}`;

async function startServer () {
    try {
        await conexPool();

        app.listen(PORT, () => {
            if (mode === "production") {
                console.log(`Servidor levantado en modo: ${mode} en ${direction}`);
            } else {
                console.log(`Servidor levantado en modo: ${mode} en ${direction}`);
            }
        });
    } catch(error){
        console.error("Error al levantar el servicio", error);
        process.exit(1);
    }
};

await startServer();
