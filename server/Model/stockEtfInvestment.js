const mongoose = require('mongoose');

const stockEtfInvestmentSchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
        required: true
    },

    theme: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'investmentTheme',
        required: true
    },

    symbol: {
        type: String,
        required: true,
        uppercase: true,
        trim: true
    },

    investmentType: {
        type: String,
        enum: ['one-time', 'consecutive'],
        required: true
    },

    amountPerPayment: {
        type: Number,
        default: 0
    },

    totalAmount: {
        type: Number,
        required: true
    },

    frequency: {
        type: String,
        default: ""
    },

    duration: {
        type: String,
        default: ""
    },

    shares: {
        type: Number,
        default: 0
    },

    /*
    =====================================
    MARKET PRICE AT PURCHASE
    =====================================
    */

    currentPrice: {
        type: Number,
        default: 0
    },

    /*
    =====================================
    MAX PROFIT USER CAN EVER EARN
    =====================================
    */

    potentialProfit: {
        type: Number,
        default: 0
    },

    /*
    =====================================
    TOTAL PROFIT ALREADY WITHDRAWN
    =====================================
    */

    withdrawnProfit: {
        type: Number,
        default: 0
    },

    /*
    =====================================
    LEVERAGE
    =====================================
    */

    isLeveraged: {
        type: Boolean,
        default: false
    },

    leverageAmount: {
        type: Number,
        default: 0
    },

    /*
    =====================================
    NEXT PAYMENT DATE
    =====================================
    */

    nextPaymentDate: {
        type: Date,
        default: null
    },

    /*
    =====================================
    STATUS
    =====================================
    */

    status: {
        type: String,
        enum: [
            'Active',
            'Leveraged',
            'Completed',
            'Cancelled'
        ],
        default: 'Active'
    },

    /*
    =====================================
    COMPLETION DATE
    =====================================
    */

    completedAt: {
        type: Date,
        default: null
    },

    /*
    =====================================
    CANCELLATION DATE
    =====================================
    */

    cancelledAt: {
        type: Date,
        default: null
    }

}, {

    timestamps: true

});

const StockEtfInvestment = mongoose.model(
    'stockEtfInvestment',
    stockEtfInvestmentSchema
);

module.exports = StockEtfInvestment;