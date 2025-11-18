const express = require("express");
const { getPosts, addPosts, delPosts, updatePost } = require("../controllers/postController");

const router = express.Router();

router.get("/getPosts", getPosts);
router.post("/addPosts", addPosts);
router.delete("/delPosts", delPosts);
router.patch("/post/:id", updatePost);

module.exports = router;
