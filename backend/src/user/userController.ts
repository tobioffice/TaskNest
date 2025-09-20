import { Request, Response, NextFunction } from "express";
import createHttpError from "http-errors";
import userModel from "./userModel.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { config } from "../config/config.js";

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

export const loginUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const { username, password } = req.body;
  if (!username || !password) {
    return next(createHttpError(400, "Username and password are required"));
  }
  const user = await userModel.findOne({ username });
  if (!user) {
    return next(createHttpError(401, "Invalid username or password"));
  }
  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    return next(createHttpError(401, "Invalid username or password"));
  }

  const jwtToken = jwt.sign(
    { id: user._id, username: user.username },
    config.jwtSecret as string,
    { expiresIn: "30d" },
  );

  res.cookie("token", jwtToken, {
    httpOnly: true,
    secure: false,
    sameSite: "lax",
  });

  res.status(200).json({
    message: "Login successful",
    name: user.name,
    username: user.username,
  });
};
