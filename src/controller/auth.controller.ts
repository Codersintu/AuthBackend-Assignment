import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import dotenv from "dotenv"
dotenv.config()
import type { Request, Response } from "express"
import { signInSchema, userSchema } from "../zodValidation/user.zod.js";
import User from "../module/user.module.js";

export const register = async (req: Request, res: Response) => {
    try {
        const Parsedata = userSchema.safeParse(req.body)

        if (!Parsedata.success) {
            res.status(400).json({ message: Parsedata.error.issues[0]?.message })
            return;
        }

        const { email, username, password } = Parsedata.data;

        const isUserExist = await User.findOne({ email: email })

        if (isUserExist) {
            res.status(400).json({ message: "user already exist!" })
            return;
        }
        const passwordHashed = await bcrypt.hash(password, 10)

        const newUser = await User.create({
            email: email,
            username: username,
            password: passwordHashed,
            role: "USER"
        })

        if (!newUser) {
            res.status(400).json({ message: "creating account failed!" })
            return;
        }

        res.status(201).json({
            messages: {
                message: "account created successfully😍",
                email: newUser.email,
                username: newUser.username
            }
        })

    } catch (error) {
        console.log(error)
        return res.status(500).json({ message: "Internal server error 🥸" })
    }
};


// login
export const login = async (req: Request, res: Response) => {
    try {
        const Parsedata = signInSchema.safeParse(req.body);

        if (!Parsedata.success) {
            res.status(400).json({ message: Parsedata.error.issues[0]?.message })
            return;
        }

        const { email, password } = Parsedata.data;
        const checkExistUser = await User.findOne({ email: email }).select("password role")

        if (!checkExistUser) {
            res.status(401).json({ message: "u are not logged In" });
            return;
        }

        const isMatchpassword = await bcrypt.compare(password, checkExistUser.password)

        if (!isMatchpassword) {
            res.status(400).json({ message: "password is wrong!" })
            return;
        }

        if (!process.env.JWT_SECRET) {
            return res.status(500).json({ message: "JWT_SECRET is not configured" })
        }

        const token = jwt.sign({ userId: checkExistUser.id, role: checkExistUser.role }, process.env.JWT_SECRET);
        res.cookie("token", token, {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            maxAge: 7 * 24 * 60 * 60 * 1000,
        });

        return res.status(201).json({
            message: "Login successfully",
            user: {
                id: checkExistUser.id,
                email: checkExistUser.email,
                token: token
            }
        })
    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" })
    }
};


export const getUserInfo = async (req: Request, res: Response) => {
    try {
        const userId = req.userId;
        const userInfo = await User.findById(userId)
        if (!userInfo) {
            res.status(400).json({ message: "User not exist" })
        }

        return res.status(201).json({
            user: {
                email: userInfo?.email,
                username: userInfo?.username,
            }
        })

    } catch (error) {
        console.log(error);
        return res.status(500).json({ message: "Internal server error" })
    }

}
