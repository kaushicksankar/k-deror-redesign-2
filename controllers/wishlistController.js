const User = require('../models/User');

// @desc    Get user wishlist
// @route   GET /api/wishlist
// @access  Private
const getWishlist = async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate('wishlist', 'name price images stock');
    if (user) {
      res.json(user.wishlist);
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Toggle product in wishlist
// @route   POST /api/wishlist/:productId
// @access  Private
const toggleWishlistItem = async (req, res) => {
  try {
    const user = await User.findById(req.user._id);
    const productId = req.params.productId;

    if (user) {
      const index = user.wishlist.indexOf(productId);
      
      if (index > -1) {
        // Remove from wishlist
        user.wishlist.splice(index, 1);
      } else {
        // Add to wishlist
        user.wishlist.push(productId);
      }
      
      await user.save();
      const updatedUser = await User.findById(req.user._id).populate('wishlist', 'name price images stock');
      res.json(updatedUser.wishlist);
    } else {
      res.status(404).json({ message: 'User not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getWishlist,
  toggleWishlistItem
};
