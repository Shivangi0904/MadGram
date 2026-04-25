import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const createToken = (userId) =>
  jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: "7d" });

const validateSignupInput = ({ name, email, password }) => {
  if (!name?.trim() || !email?.trim() || !password?.trim()) {
    return "Name, email, and password are required";
  }

  if (!/\S+@\S+\.\S+/.test(email)) {
    return "Please provide a valid email address";
  }

  if (password.length < 6) {
    return "Password must be at least 6 characters long";
  }

  return null;
};

const validateLoginInput = ({ email, password }) => {
  if (!email?.trim() || !password?.trim()) {
    return "Email and password are required";
  }

  return null;
};

export const signup = async (req, res, next) => {
  try {
    const { name, email, password, bio, avatar } = req.body;
    const validationError = validateSignupInput({ name, email, password });

    if (validationError) {
      return res.status(400).json({ message: validationError });
    }

    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(409).json({ message: "An account with this email already exists" });
    }

    const saltRounds = 10;
    const hashedPassword = await bcrypt.hash(password, saltRounds);

    const user = await User.create({
      name: name.trim(),
      email: email.toLowerCase(),
      password: hashedPassword,
      bio: bio?.trim() || undefined,
      avatar: avatar?.trim() || undefined,
    });

    res.status(201).json({
      message: "Account created successfully",
      token: createToken(user._id),
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        bio: user.bio,
        avatar: user.avatar,
        createdAt: user.createdAt,
      },
    });
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const validationError = validateLoginInput({ email, password });

    if (validationError) {
      return res.status(400).json({ message: validationError });
    }

    const user = await User.findOne({ email: email.toLowerCase() });
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const passwordMatches = await bcrypt.compare(password, user.password);
    if (!passwordMatches) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    res.json({
      message: "Login successful",
      token: createToken(user._id),
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        bio: user.bio,
        avatar: user.avatar,
        createdAt: user.createdAt,
      },
    });
  } catch (error) {
    next(error);
  }
};
