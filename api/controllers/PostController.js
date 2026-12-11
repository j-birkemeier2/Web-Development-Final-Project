module.exports = {
  index: async function (req, res) {
    const posts = await Post.find();
    return res.view('pages/blog', { posts });
  },

  create: async function (req, res) {
    const params = req.allParams();
    const title = params.title;
    const body = params.body;

    try {
      await Post.create({
        title: title,
        body: body,
      });
    } catch (err) {
      return res.badRequest(err.message);
    }

    return res.redirect('/blog');
  },

  manage: async function (req, res) {
    const posts = await Post.find();
    return res.view('pages/edit-posts', { posts });
  },

  update: async function (req, res) {
    const params = req.allParams();
    const id = params.id;
    const title = params.title;
    const body = params.body;

    try {
      await Post.updateOne({ id: id }).set({
        title: title,
        body: body,
      });
    } catch (err) {
      return res.badRequest(err.message);
    }

    return res.redirect('/edit-posts');
  },

  destroy: async function (req, res) {
    const params = req.allParams();
    const id = params.id;

    try {
      await Post.destroyOne({ id: id });
    } catch (err) {
      return res.badRequest(err.message);
    }

    return res.redirect('/edit-posts');
  },
};