const User = require('../models/User');
const Order = require('../models/Order');
const Product = require('../models/Product');

exports.getDashboard = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalProducts = await Product.countDocuments();
    const totalOrders = await Order.countDocuments();

    const stats = await Order.aggregate([
      {
        $match: { status: 'delivered' } 
      },
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: '$totalAmount' },
          totalCommission: { $sum: '$commissionAmount' }
        }
      }
    ]);

    const { totalRevenue = 0, totalCommission = 0 } = stats[0] || {};

    res.json({
      success: true,
      data: {
        totalUsers,
        totalProducts,
        totalOrders,
        totalRevenue,
        totalCommission
      }
    });
  } catch (error) {
    console.error('Erreur lors de la récupération du tableau de bord admin:', error);
    res.status(500).json({
      success: false,
      message: 'Erreur serveur'
    });
  }
};

exports.getUsers = async (req, res) => { res.status(501).json({ message: 'Not implemented' }) };
exports.getUser = async (req, res) => { res.status(501).json({ message: 'Not implemented' }) };
exports.updateUser = async (req, res) => { res.status(501).json({ message: 'Not implemented' }) };
exports.deleteUser = async (req, res) => { res.status(501).json({ message: 'Not implemented' }) };
exports.getProducts = async (req, res) => { res.status(501).json({ message: 'Not implemented' }) };
exports.approveProduct = async (req, res) => { res.status(501).json({ message: 'Not implemented' }) };
exports.getOrders = async (req, res) => { res.status(501).json({ message: 'Not implemented' }) };
exports.getOrder = async (req, res) => { res.status(501).json({ message: 'Not implemented' }) };
exports.getSettings = async (req, res) => { res.status(501).json({ message: 'Not implemented' }) };
exports.updateSettings = async (req, res) => { res.status(501).json({ message: 'Not implemented' }) };
