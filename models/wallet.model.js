import mongoose from 'mongoose';

const { Schema, Types } = mongoose;

const walletSchema = new Schema(
  {
    user: {
      type: Types.ObjectId,
      ref: 'User',
      required: [true, ''],
    },
    accountNumber: {
      type: Number,
      unique: true,
      required: [true, ''],
    },
    currency: {
      type: String,
      enum: {
        values: ['NGN', 'USD'],
        message: '',
      },
      default: 'NGN',
    },
    balance: {
      type: Number,
      default: 0,
    },
    dailyLimit: {
      type: Number,
      default: 500000,
    },
    status: {
      type: String,
      enum: {
        values: ['active', 'frozen'],
        message: '',
      },
      default: 'active',
    },
  },
  { timestamps: true },
);

const Wallet = mongoose.models.Wallet || mongoose.model('Wallet', walletSchema);

export default Wallet;
