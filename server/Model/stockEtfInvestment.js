const mongoose = require('mongoose');

const stockEtfInvestmentSchema = new mongoose.Schema({
  user:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user",
        required:true
    },

    theme:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"investmentTheme",
        required:true
    },

    symbol:{
        type:String,
        required:true,
        uppercase:true
    },

    investmentType:{
        type:String,
        enum:["one-time","consecutive"],
        required:true
    },

    amountPerPayment:Number,

    totalAmount:Number,

    frequency:String,

    duration:String,

    shares:Number,

    currentPrice:{
        type:Number,
        default:0
    },

    potentialProfit:Number,

    leverageAmount:{
        type:Number,
        default:0
    },

    status:{
        type:String,
        enum:["active","completed","cancelled"],
        default:"active"
    },

    isLeveraged:{
        type:Boolean,
        default:false
    },

    nextPaymentDate:Date,
  nextPaymentDate: Date
}, { timestamps: true });


const StockEtfInvestment = mongoose.model('stockEtfInvestment', stockEtfInvestmentSchema);
module.exports = StockEtfInvestment;