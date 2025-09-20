import { Request, Response, NextFunction } from "express";
import createHttpError from "http-errors";
import userModel from "./userModel.js";
import bcrypt from "bcrypt";

export const registerUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const { name, username, password } = req.body;
  if (!name || !username || !password) {
    return next(createHttpError(400, "Username and password are required"));
  }
  const user = await userModel.findOne({ username });
  if (user) {
    return next(createHttpError(409, "Username already exists"));
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = new userModel({
    name,
    username,
    password: hashedPassword,
  });
  await newUser.save();

  res.status(201).json({
    message: "User registered successfully",
    name: newUser.name,
    username: newUser.username,
  });
};
