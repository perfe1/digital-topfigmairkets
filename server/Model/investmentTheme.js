const mongoose = require('mongoose');

const investmentThemeSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['stock', 'etf'],
    required: true
  },
  coverImage: {
    type: String, // Cloudinary URL
    required: true
  },
  symbols: [{
    type: String,
    uppercase: true,
    trim: true
  }],
  status: {
    type: String,
    enum: ['active', 'inactive'],
    default: 'active'
  },
  createdBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'user'
  }
}, { timestamps: true });

const InvestmentTheme = mongoose.model('investmentTheme', investmentThemeSchema);
module.exports = InvestmentTheme;