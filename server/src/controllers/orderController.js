const Order = require('../models/Order');
const Product = require('../models/Product');
const User = require('../models/User');

const createOrder = async (req, res) => {
  const { shippingAddress, paymentMethod = 'Cash on Delivery' } = req.body;

  const user = await User.findById(req.user._id).populate('cart.product');
  if (!user.cart.length) {
    return res.status(400).json({ message: 'Cart is empty.' });
  }

  const items = user.cart
    .filter((item) => item.product)
    .map((item) => ({
      product: item.product._id,
      name: item.product.name,
      image: item.product.image,
      price: item.product.price,
      quantity: item.quantity,
    }));

  const itemsPrice = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const taxPrice = Number((itemsPrice * 0.1).toFixed(2));
  const shippingPrice = itemsPrice > 100 ? 0 : 15;
  const totalPrice = itemsPrice + taxPrice + shippingPrice;

  for (const item of items) {
    const product = await Product.findById(item.product);
    if (!product || product.stock < item.quantity) {
      return res.status(400).json({ message: `Insufficient stock for ${item.name}.` });
    }
    product.stock -= item.quantity;
    await product.save();
  }

  const order = await Order.create({
    user: req.user._id,
    items,
    shippingAddress,
    paymentMethod,
    itemsPrice,
    taxPrice,
    shippingPrice,
    totalPrice,
  });

  user.cart = [];
  await user.save();

  return res.status(201).json(order);
};

const getMyOrders = async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
  return res.json(orders);
};

const getAllOrders = async (req, res) => {
  const orders = await Order.find({}).populate('user', 'name email').sort({ createdAt: -1 });
  return res.json(orders);
};

module.exports = {
  createOrder,
  getMyOrders,
  getAllOrders,
};
