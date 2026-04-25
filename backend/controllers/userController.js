import Post from "../models/Post.js";
import User from "../models/User.js";

const formatUserProfile = (user) => ({
  id: user._id,
  name: user.name,
  email: user.email,
  bio: user.bio,
  avatar: user.avatar,
  createdAt: user.createdAt,
});

export const getMyProfile = async (req, res, next) => {
  try {
    const posts = await Post.find({ userId: req.user._id })
      .populate("userId", "name email bio avatar")
      .populate("comments.userId", "name email avatar")
      .sort({ createdAt: -1 });

    res.json({
      user: formatUserProfile(req.user),
      posts,
    });
  } catch (error) {
    next(error);
  }
};

export const getUsers = async (req, res, next) => {
  try {
    const users = await User.find().select("name email bio avatar createdAt").sort({ createdAt: -1 });

    const usersWithCounts = await Promise.all(
      users.map(async (user) => {
        const postCount = await Post.countDocuments({ userId: user._id });

        return {
          id: user._id,
          name: user.name,
          email: user.email,
          bio: user.bio,
          avatar: user.avatar,
          createdAt: user.createdAt,
          postCount,
        };
      })
    );

    res.json(usersWithCounts);
  } catch (error) {
    next(error);
  }
};

export const getUserProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.params.id).select("name email bio avatar createdAt");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const posts = await Post.find({ userId: user._id })
      .populate("userId", "name email bio avatar")
      .populate("comments.userId", "name email avatar")
      .sort({ createdAt: -1 });

    res.json({
      user: formatUserProfile(user),
      posts,
    });
  } catch (error) {
    next(error);
  }
};
