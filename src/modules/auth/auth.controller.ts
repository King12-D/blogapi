import type { Request, Response } from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import User from "../schema/user.schema";

export const signUp = async (req: Request, res: Response) => {
  try {
    const { username, email, password, role } = req.body;

    //Check if user alresdy exists in the database
    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res
        .status(400)
        .json({ message: "User with this email or password already exists" });

    //Hash the user password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    //Create new user
    const newUser = new User({
      username,
      email,
      password: hashedPassword,
      role,
    });

    await newUser.save();

    //Create a token
    const token = jwt.sign(
      { id: newUser._id, role: newUser.role },
      process.env.JWT_SECRET!,
      {
        expiresIn: "1d",
      }
    );

    return res.status(201).json({
      message: "User created successfully",
      user: {
        id: newUser._id,
        token,
        username: newUser.username,
        email: newUser.email,
        role: newUser.role,
      },
    });
  } catch (error: any) {
    console.log("Error creating user, please try again", error.message);
  }
};

//Login user
export const login = async (req: Request, res: Response) => {
  try {
    const { email, password, role } = req.body;

    //Check if user Exists in the Database
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    //Compare passwords
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch)
      return res.status(400).json({ message: "Invalid password or email" });

    //Create a token
    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET!,
      {
        expiresIn: "1d",
      }
    );

    return res.status(200).json({
      message: "User loggedIn successfully",
      user: {
        id: user._id,
        token,
        username: user.username,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error: any) {
    console.log("Error loging In, please try again", error.message);
    return res.status(400).json({ message: "Input field required" });
  }
};
