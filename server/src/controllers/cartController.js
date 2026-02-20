const User = require('../models/User');
const Product = require('../models/Product');

const getCart = async (req, res) => {
  const user = await User.findById(req.user._id).populate('cart.product');
  return res.json(user.cart);
};

const addToCart = async (req, res) => {
  const { productId, quantity = 1 } = req.body;
  const product = await Product.findById(productId);

  if (!product) {
    return res.status(404).json({ message: 'Product not found.' });
  }

  const user = await User.findById(req.user._id);
  const existingItem = user.cart.find((item) => item.product.toString() === productId);

  if (existingItem) {
    existingItem.quantity += Number(quantity);
  } else {
    user.cart.push({ product: productId, quantity });
  }

  await user.save();
  await user.populate('cart.product');

  return res.status(201).json(user.cart);
};

const updateCartItem = async (req, res) => {
  const { quantity } = req.body;
  const user = await User.findById(req.user._id);
  const item = user.cart.find((cartItem) => cartItem.product.toString() === req.params.productId);

  if (!item) {
    return res.status(404).json({ message: 'Cart item not found.' });
  }

  item.quantity = Math.max(1, Number(quantity));
  await user.save();
  await user.populate('cart.product');

  return res.json(user.cart);
};

const removeCartItem = async (req, res) => {
  const user = await User.findById(req.user._id);
  user.cart = user.cart.filter((item) => item.product.toString() !== req.params.productId);
  await user.save();
  await user.populate('cart.product');

  return res.json(user.cart);
};

module.exports = {
  getCart,
  addToCart,
  updateCartItem,
  removeCartItem,
};
