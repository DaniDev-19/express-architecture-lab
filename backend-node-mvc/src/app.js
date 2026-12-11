import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import dotenv from "dotenv";
import { corsOptions } from "./utils/cors.js";
import { helmetOptions } from "./utils/helmet.js";
import { errorHandler } from "./middleware/error.middleware.js";

import userRoutes from "./routes/users.routes.js";

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors(corsOptions));
app.use(helmet(helmetOptions));
app.use(morgan("dev"));

app.use("/api/users", userRoutes);

app.get("/", (_req, res) => {
  res.json({
    status: "Ok",
    code: 200,
    data: {
      day: new Date().getDate(),
      montht: new Date().getMonth(),
      year: new Date().getFullYear(),
    },
  });
});

app.use(errorHandler);

export default app;
