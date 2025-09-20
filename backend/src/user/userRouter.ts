import { Router } from "express";

const userRouter = Router();

import { registerUser, loginUser } from "./userController.js";

userRouter.post("/register", registerUser);
userRouter.post("/login", loginUser);

export default userRouter;
