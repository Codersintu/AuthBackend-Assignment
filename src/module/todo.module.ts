import { Schema, model, Types } from "mongoose";

export interface ITodo {
  title: string;
  completed: boolean;
  user: Types.ObjectId;
  createdAt: Date;
}

const todoSchema = new Schema<ITodo>(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },
    completed: {
      type: Boolean,
      default: false,
    },
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
  },
  { timestamps: true }
);

export const Todo = model<ITodo>("Todo", todoSchema);