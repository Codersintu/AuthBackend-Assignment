import type { Request, Response } from "express";
import { Todo } from "../module/todo.module.js";

//create
export const createTodo = async (req: Request, res: Response) => {
  try {
    const { title } = req.body;


    if (!title || title.trim() === "") {
      return res.status(400).json({
        message: "Title is required",
      });
    }

    const todo = await Todo.create({
      title,
      user: req.userId,
    });

    res.status(201).json(todo);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to create todo" });
  }
};


export const getTodos = async (req: Request, res: Response) => {
  try {
    const todos = await Todo.find({ user: req.userId }).sort({ createdAt: -1 });

    res.json(todos);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch todos" });
  }
};

//get one
export const getTodo = async (req: Request, res: Response) => {
  try {
    const todo = await Todo.findOne({
      _id: req.params.id,
      user: req.userId,
    });

    if (!todo) {
      return res.status(404).json({
        message: "Todo not found",
      });
    }

    res.json(todo);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to fetch todo" });
  }
};


export const updateTodo = async (req: Request, res: Response) => {
  try {
    const { title, completed } = req.body;

    const todo = await Todo.findOneAndUpdate(
      { _id: req.params.id, user: req.userId },
      { title, completed },
      {  returnDocument: "after" }
    );

    if (!todo) {
      return res.status(404).json({
        message: "Todo not found",
      });
    }

    res.json(todo);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to update todo" });
  }
};


export const deleteTodo = async (req: Request, res: Response) => {
  try {
    const todo = await Todo.findOneAndDelete({
      _id: req.params.id,
      user: req.userId,
    });

    if (!todo) {
      return res.status(404).json({
        message: "Todo not found",
      });
    }

    res.json({ message: "Deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to delete todo" });
  }
};