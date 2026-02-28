import mongoose from 'mongoose';

const { Schema, Types } = mongoose;

const kycSchema = new Schema(
  {
    user: {
      type: Types.ObjectId,
      ref: 'User',
      required: [true, ''],
    },
    idType: {
      type: String,
      enum: {
        values: ['passport', 'national_id', 'drivers_license'],
        message: '',
      },
    },
    idNumber: {
      type: String,
      required: [true, ''],
    },
    documentUrl: {
      type: String,
      required: [true, ''],
    },
    reviewedBy: {
      type: Types.ObjectId,
      ref: 'User',
    },
  },
  { timestamps: true },
);

const KYC = mongoose.models.kyc || mongoose.model('KYC', kycSchema);

export default KYC;
