import mongoose from 'mongoose';

const { Schema, Types } = mongoose;

const otpSchema = new Schema({
  user: {
    type: Types.ObjectId,
    ref: 'User',
    required: [true, ''],
  },
  code: String,
  expiresAt: Date,
});

const Otp = mongoose.models.Otp || mongoose.model('Otp', otpSchema);

export default Otp;
