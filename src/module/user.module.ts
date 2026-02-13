import mongoose, { model } from "mongoose";

const ROLES = ["USER", "ADMIN"] as const;
export type Role = typeof ROLES[number];

interface IUser {
  username:string;
  email: string;
  password: string;
  role:Role
}

const UserSchema = new mongoose.Schema<IUser>(
  {
    username: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
      maxlength: 30,
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true,
      unique: true,
      index: true,
    },
    password: {
      type: String,
      required: true,
      minlength: 6,
    },
    role: {
      type: String,
      enum: ROLES,
      default: "USER",
    },
  },
  { timestamps: true }
);

const User = model<IUser>("User", UserSchema);
export default User;