import { Router } from "express";

const userRouter = Router();

import { registerUser } from "./userController.js";

userRouter.post("/register", registerUser);

export default userRouter;
