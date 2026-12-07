import Favorite from '../models/Favorite.js';

const getFavorites = async (req, res) => {
  try {
    const favorites = await Favorite.find({ userId: req.user.oid })
      .populate('siteId')
      .sort({ createdAt: -1 });
    return res.json(favorites);
  } catch (err) {
    return res.status(500).json('Server error');
  }
};

const add = async (req, res) => {
  try {
    const fav = new Favorite({ userId: req.user.oid, siteId: req.body.siteId });
    const saved = await fav.save();
    return res.status(201).json(saved);
  } catch (err) {
    if (err.code === 11000) return res.status(409).json('Already favorited');
    return res.status(500).json('Server error');
  }
};

const remove = async (req, res) => {
  try {
    const fav = await Favorite.findOneAndDelete({ userId: req.user.oid, siteId: req.params.siteId });
    if (!fav) return res.status(404).json('Favorite not found');
    return res.json('Removed');
  } catch (err) {
    return res.status(500).json('Server error');
  }
};

export default { getFavorites, add, remove };
