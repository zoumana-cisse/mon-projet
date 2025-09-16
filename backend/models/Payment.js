const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema({
  order: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Order',
    required: true
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  amount: {
    type: Number,
    required: true
  },
  currency: {
    type: String,
    default: 'XOF',
    required: true
  },
  paymentMethod: {
    type: String,
    enum: ['mobile_money', 'bank_transfer', 'cash_on_delivery', 'credit_card', 'paypal'],
    required: true
  },
  status: {
    type: String,
    enum: ['pending', 'processing', 'completed', 'failed', 'cancelled', 'refunded'],
    default: 'pending'
  },
  transactionId: {
    type: String,
    unique: true,
    sparse: true
  },
  externalReference: {
    type: String,
    unique: true,
    sparse: true
  },
  paymentDetails: {
    phoneNumber: String,
    operator: {
      type: String,
      enum: ['orange_money', 'free_money', 'mtn_money', 'moov_money']
    },
    bankName: String,
    accountNumber: String,
    cardLast4: String,
    cardBrand: String
  },
  gatewayResponse: {
    type: mongoose.Schema.Types.Mixed,
    default: {}
  },
  failureReason: String,
  processedAt: Date,
  refundedAt: Date,
  refundAmount: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Index pour les recherches
paymentSchema.index({ order: 1 });
paymentSchema.index({ user: 1 });
paymentSchema.index({ status: 1 });
paymentSchema.index({ transactionId: 1 });
paymentSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Payment', paymentSchema);






