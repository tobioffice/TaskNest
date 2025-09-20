import mongoose, { Schema } from "mongoose";
import { User } from "./userTypes.js";

export const UserSchema = new Schema<User>(
  {
    name: { type: String, required: true },
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
  },
  { timestamps: true },
);

const userModel = mongoose.model<User>("User", UserSchema);
export default userModel;
