import { NextFunction, Request, Response } from "express";
import User from "../models/User.js";
import { compare, hash } from "bcrypt";
import { createToken } from "../utils/token-manager.js";
import { COOKIE_NAME } from "../utils/constant.js";

const isDev = process.env.NODE_ENV !== "production";

export const getAllUsers = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    //get all users
    const users = await User.find();

    return res.status(200).json({ message: "OK", users });
  } catch (error: unknown) {
    return res.status(500).json({
      message: "ERROR",
      cause: error instanceof Error ? error.message : "Unknown error",
    });
  }
};

export const userSignup = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    //user signup
    const { name, email, password } = req.body;
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(401).send("User already registered");
    }
    const hashedPassword = await hash(password, 10);
    const user = new User({ name, email, password: hashedPassword });
    await user.save();

    //create token and store cookies

    res.clearCookie(COOKIE_NAME, {
      httpOnly: true,
      signed: true,
      path: "/",
      ...(isDev ? { domain: "localhost" } : { sameSite: "none", secure: true }),
    });
    const token = createToken(user._id.toString(), user.email, "7d");
    const expires = new Date();
    expires.setDate(expires.getDate() + 7);
    res.cookie(COOKIE_NAME, token, {
      path: "/",
      expires,
      httpOnly: true,
      signed: true,
      ...(isDev ? { domain: "localhost" } : { sameSite: "none", secure: true }),
    });

    return res
      .status(201)
      .json({ message: "OK", name: user.name, email: user.email });
  } catch (error: unknown) {
    return res.status(500).json({
      message: "ERROR",
      cause: error instanceof Error ? error.message : "Unknown error",
    });
  }
};

export const userlogin = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    //user login
    const { name, email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).send("User not registered");
    }
    const isPasswordCorrect = await compare(password, user.password);
    if (!isPasswordCorrect) {
      return res.status(403).send("Incorrect Password");
    }

    res.clearCookie(COOKIE_NAME, {
      httpOnly: true,
      signed: true,
      path: "/",
      ...(isDev ? { domain: "localhost" } : { sameSite: "none", secure: true }),
    });
    const token = createToken(user._id.toString(), user.email, "7d");
    const expires = new Date();
    expires.setDate(expires.getDate() + 7);
    res.cookie(COOKIE_NAME, token, {
      path: "/",

      expires,
      httpOnly: true,
      signed: true,
      ...(isDev ? { domain: "localhost" } : { sameSite: "none", secure: true }),
    });

    return res
      .status(201)
      .json({ message: "OK", name: user.name, email: user.email });
  } catch (error: unknown) {
    return res.status(500).json({
      message: "ERROR",
      cause: error instanceof Error ? error.message : "Unknown error",
    });
  }
};

export const verifyUser = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    //find the user
    const user = await User.findById(res.locals.jwtData.id);
    if (!user) {
      return res.status(401).send("User not registered or Token malfunctioned");
    }
    if (user._id.toString() !== res.locals.jwtData.id) {
      return res.status(401).send("Permissions didn\'t match");
    }
    return res
      .status(201)
      .json({ message: "OK", name: user.name, email: user.email });
  } catch (error: unknown) {
    return res.status(500).json({
      message: "ERROR",
      cause: error instanceof Error ? error.message : "Unknown error",
    });
  }
};

export const userLogout = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    //find the user
    const user = await User.findById(res.locals.jwtData.id);
    if (!user) {
      return res.status(401).send("User not registered or Token malfunctioned");
    }
    if (user._id.toString() !== res.locals.jwtData.id) {
      return res.status(401).send("Permissions didn\'t match");
    }
    res.clearCookie(COOKIE_NAME, {
      httpOnly: true,
      signed: true,
      path: "/",
      ...(isDev ? { domain: "localhost" } : { sameSite: "none", secure: true }),
    });

    return res
      .status(200)
      .json({ message: "OK", name: user.name, email: user.email });
  } catch (error: unknown) {
    return res.status(500).json({
      message: "ERROR",
      cause: error instanceof Error ? error.message : "Unknown error",
    });
  }
};
