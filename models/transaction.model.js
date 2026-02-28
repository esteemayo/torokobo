import mongoose from 'mongoose';

const { Schema, Types } = mongoose;

const transactionSchema = new Schema(
  {
    reference: {
      type: String,
      unique: true,
      required: [true, ''],
    },
    type: {
      type: String,
      enum: {
        values: ['deposit', 'withdrawal', 'transfer'],
        message: '',
      },
      required: [true, ''],
    },
    amount: {
      type: Number,
      required: [true, ''],
    },
    currency: {
      type: String,
      default: 'NGN',
    },
    senderWallet: {
      type: Types.ObjectId,
      ref: 'Wallet',
      required: [true, ''],
    },
    receiverWallet: {
      type: Types.ObjectId,
      ref: 'Wallet',
      required: [true, ''],
    },
    failureReason: String,
  },
  { timestamps: true },
);

const Transaction =
  mongoose.models.Transaction ||
  mongoose.model('Transaction', transactionSchema);

export default Transaction;
