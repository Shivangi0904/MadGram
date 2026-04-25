import Post from "../models/Post.js";

const populatePostQuery = () =>
  Post.find()
    .populate("userId", "name email bio avatar")
    .populate("comments.userId", "name email avatar")
    .sort({ createdAt: -1 });

const populatePostById = (postId) =>
  Post.findById(postId)
    .populate("userId", "name email bio avatar")
    .populate("comments.userId", "name email avatar");

export const getPosts = async (req, res, next) => {
  try {
    const posts = await populatePostQuery();
    res.json(posts);
  } catch (error) {
    next(error);
  }
};

export const createPost = async (req, res, next) => {
  try {
    const { content } = req.body;
    const imageUrl = req.file
      ? `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`
      : "";

    if (!content?.trim() && !imageUrl) {
      return res.status(400).json({ message: "Post content or an image is required" });
    }

    const post = await Post.create({
      userId: req.user._id,
      content: content?.trim() || "",
      imageUrl,
      likes: [],
      comments: [],
    });

    const populatedPost = await populatePostById(post._id);

    res.status(201).json(populatedPost);
  } catch (error) {
    next(error);
  }
};

export const deletePost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    if (post.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: "You can only delete your own posts" });
    }

    await post.deleteOne();
    res.json({ message: "Post deleted successfully" });
  } catch (error) {
    next(error);
  }
};

export const toggleLikePost = async (req, res, next) => {
  try {
    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    const userId = req.user._id.toString();
    const alreadyLiked = post.likes.some((like) => like.toString() === userId);

    if (alreadyLiked) {
      post.likes = post.likes.filter((like) => like.toString() !== userId);
    } else {
      post.likes.push(req.user._id);
    }

    await post.save();

    const updatedPost = await populatePostById(post._id);

    res.json(updatedPost);
  } catch (error) {
    next(error);
  }
};

export const addCommentToPost = async (req, res, next) => {
  try {
    const { text } = req.body;

    if (!text?.trim()) {
      return res.status(400).json({ message: "Comment text is required" });
    }

    const post = await Post.findById(req.params.id);

    if (!post) {
      return res.status(404).json({ message: "Post not found" });
    }

    post.comments.push({
      userId: req.user._id,
      text: text.trim(),
    });

    await post.save();

    const updatedPost = await populatePostById(post._id);

    res.json(updatedPost);
  } catch (error) {
    next(error);
  }
};
