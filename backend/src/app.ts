import userRoutes from "./routes/user.routes.js";
import express from "express";
import cors from "cors";
import { errorHandler } from "./middlewares/errorHandler.js";

const app = express();

app.use(express.json());

app.use(cors());

app.use("/", userRoutes);

app.use(errorHandler);

export default app;
