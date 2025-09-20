import express from "express";
import morgan from "morgan";
import cookieParser from "cookie-parser";
import userRouter from "./user/userRouter.js";
import { globalErrorHandler } from "./middlewares/globalErrorHandler.js";

const app = express();

app.use(express.json());
app.use(morgan("dev"));
app.use(cookieParser());

app.use("/api/users", userRouter);

app.get("/", (_req, res) => {
  res.send("Hello, TaskNest!");
});

app.use(globalErrorHandler);

export default app;
