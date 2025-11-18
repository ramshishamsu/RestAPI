const Post = require("../models/postModel");

// GET all posts
const getPosts = async (req, res) => {
  const posts = await Post.find();
  res.json(posts);
};

// ADD a post
const addPosts = async (req, res) => {
  const newPost = new Post({
    title: req.body.title,
    content: req.body.content
  });

  await newPost.save();
  res.json({ message: "Post Added", newPost });
};

// DELETE a post
const delPosts = async (req, res) => {
  const id = req.body.id;
  await Post.findByIdAndDelete(id);
  res.json({ message: "Post Deleted" });
};

// UPDATE a post
const updatePost = async (req, res) => {
  const id = req.params.id;
  const updated = await Post.findByIdAndUpdate(id, req.body, { new: true });
  res.json({ message: "Post Updated", updated });
};

module.exports = { getPosts, addPosts, delPosts, updatePost };
