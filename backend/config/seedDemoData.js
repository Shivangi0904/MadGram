import bcrypt from "bcrypt";
import Post from "../models/Post.js";
import User from "../models/User.js";

const demoUsers = [
  {
    name: "Aarav Malhotra",
    email: "aarav@example.com",
    password: "password123",
    bio: "Frontend-focused builder who loves clean UI and fast iteration.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Riya Kapoor",
    email: "riya@example.com",
    password: "password123",
    bio: "Product-minded developer sharing ideas about startups and community.",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80",
  },
  {
    name: "Kabir Sen",
    email: "kabir@example.com",
    password: "password123",
    bio: "Backend and database enthusiast shipping side projects every weekend.",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80",
  },
];

const seedDemoData = async () => {
  const existingUsers = await User.countDocuments();

  if (existingUsers > 0) {
    return;
  }

  const hashedPassword = await bcrypt.hash("password123", 10);

  const createdUsers = await User.insertMany(
    demoUsers.map((user) => ({
      ...user,
      password: hashedPassword,
    }))
  );

  await Post.insertMany([
    {
      userId: createdUsers[0]._id,
      content: "Building MadGram this week. The fun part is making the feed feel alive with small design details.",
      imageUrl:
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1200&q=80",
      likes: [createdUsers[1]._id],
      comments: [
        {
          userId: createdUsers[2]._id,
          text: "That sounds great. Clean product polish always stands out.",
        },
      ],
    },
    {
      userId: createdUsers[1]._id,
      content: "Today’s thought: the best student projects are the ones that feel complete, not just technically correct.",
      likes: [createdUsers[0]._id, createdUsers[2]._id],
      comments: [
        {
          userId: createdUsers[0]._id,
          text: "Completely agree. Small UX touches matter a lot in interviews too.",
        },
      ],
    },
    {
      userId: createdUsers[2]._id,
      content: "Just finished wiring MongoDB Atlas and auth on a side project. Next up is image uploads and public profile pages.",
      imageUrl:
        "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80",
      likes: [],
      comments: [],
    },
  ]);

  console.log("Demo users and posts seeded");
};

export default seedDemoData;
