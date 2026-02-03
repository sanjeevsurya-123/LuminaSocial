
const Post = require('../models/Post');

exports.createPost = async (req, res) => {
  try {
    const { caption, tags, mediaType } = req.body;
    const mediaUrl = req.file ? `/uploads/${req.file.filename}` : req.body.mediaUrl;
    
    const newPost = new Post({
      userId: req.user.id,
      username: req.user.username,
      userPic: req.user.profilePic,
      caption,
      mediaUrl,
      mediaType,
      tags: tags ? tags.split(',') : []
    });

    await newPost.save();
    res.status(201).json(newPost);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.getPosts = async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.likePost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post.likes.includes(req.user.id)) {
      await post.updateOne({ $push: { likes: req.user.id } });
      res.status(200).json("Post liked");
    } else {
      await post.updateOne({ $pull: { likes: req.user.id } });
      res.status(200).json("Post unliked");
    }
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

exports.commentPost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    const comment = {
      userId: req.user.id,
      username: req.user.username,
      text: req.body.text
    };
    post.comments.push(comment);
    await post.save();
    res.json(post);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
