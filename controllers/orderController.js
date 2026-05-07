const Order = require('../models/Order');
exports.createOrder = async (req, res, next) => {
  try {
    const { items } = req.body;
    const order = await Order.create({ items, totalAmount: 0 });
    res.status(201).json({ success: true, data: order });
  } catch (err) { next(err); }
};
exports.getAllOrders = async (req, res, next) => {
  try {
    const orders = await Order.find().populate('items.productId');
    res.json({ success: true, data: orders });
  } catch (err) { next(err); }
};