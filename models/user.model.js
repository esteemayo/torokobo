import jwt from 'jsonwebtoken';
import crypto from 'crypto';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

const { Schema } = mongoose;

const userSchema = new Schema(
  {
    fullName: {
      type: String,
      trim: true,
      required: [true, 'Please provide your fullName'],
      minLength: [6, 'Your fullName cannot be less than 6 characters long'],
      maxLength: [50, 'Your fullName cannot be more than 50 characters long'],
    },
    email: {
      type: String,
      trim: true,
      unique: true,
      lowercase: true,
      required: [true, 'Please provide your email address'],
      validate: {
        validator: function (val) {
          const emailRegex =
            /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\0-9]+\.)+[a-zA-Z]{2,}))$/;

          return emailRegex.test(val);
        },
        message: 'Please enter a valid email address',
      },
    },
    phone: {
      type: String,
      required: [true, ''],
    },
    password: {
      type: String,
      required: [true, 'Please enter your password'],
      minLength: [8, 'Password must be at least 8 characters long'],
      maxLength: [32, 'Password cannot exceed 32 characters'],
      validate: {
        validator: function (val) {
          const passwordRegex =
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
          return passwordRegex.test(val);
        },
        message:
          'Password must contain at least one lowercase letter, one uppercase letter, one number, one special character, and at least 8 characters long',
      },
      select: false,
    },
    confirmPassword: {
      type: String,
      validate: {
        validator: function (val) {
          return val === this.password;
        },
        message: 'Passwords do not match',
      },
    },
    role: {
      type: String,
      enum: {
        values: ['user', 'admin'],
        message: 'Role is either: user or admin',
      },
      default: 'user',
    },
    onboardingStatus: {
      type: String,
      enum: {
        values: [
          'registered',
          'email_verified',
          'kyc_submitted',
          'kyc_approved',
          'kyc_rejected',
        ],
        message: '',
      },
      default: 'registered',
    },
    accountStatus: {
      type: String,
      enum: {
        values: ['active', 'restricted', 'frozen'],
        message: '',
      },
      default: 'restricted',
    },
    transactionPin: String,
    isEmailVerified: {
      type: Boolean,
      default: false,
    },
    passwordChangedAt: Date,
    passwordResetToken: String,
    passwordResetExpires: Date,
  },
  { timestamps: true },
);

const User = mongoose.models.User || mongoose.model('User', userSchema);

export default User;
