module.exports = {
  index: async function (req, res) {
    const posts = await Post.find();
    return res.view('pages/blog', { posts });
  },
};