import { Request, NextFunction, Response } from "express";
import { User } from "../user/userTypes.js";
import createHttpError from "http-errors";
import jwt from "jsonwebtoken";
import userModel from "../user/userModel.js";

interface CustomRequest extends Request {
  user?: User;
}

export const protectedRote = async (
  req: CustomRequest,
  _res: Response,
  next: NextFunction,
) => {
  const token = req.cookies?.token;
  if (!token) {
    return next(createHttpError(401, "Unauthorized: No token provided"));
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as {
      id: string;
      username: string;
    };

    const user = await userModel.findById(decoded.id).select("-password");
    if (!user) {
      return next(createHttpError(401, "Unauthorized: User not found"));
    }

    req.user = user;
    next();
  } catch (err) {
    console.log(err);
  }
};
