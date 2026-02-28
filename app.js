/* eslint-disable */

import express from 'express';
import dotenv from 'dotenv';
import cookieParser from 'cookie-parser';
import morgan from 'morgan';
import 'colors';

import authRoutes from './routes/auth.route.js';
import kycRoutes from './routes/kyc.route.js';
import userRoutes from './routes/user.route.js';
import otpRoutes from './routes/otp.route.js';
import transactionRoutes from './routes/transaction.route.js';
import walletRoutes from './routes/wallet.route.js';

import { errorMiddleware } from './middlewares/error.middleware.js';

dotenv.config({ path: './config.env' });

const app = express();

if (app.get('env') !== 'production') {
  app.use(morgan('dev'));
}

app.use(express.json({ limit: '10kb' }));
app.use(express.urlencoded({ extended: true, limit: '10kb' }));

app.use(cookieParser());

app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/kyc', kycRoutes);
app.use('/api/v1/users', userRoutes);
app.use('/api/v1/otp', otpRoutes);
app.use('/api/v1/transactions', transactionRoutes);
app.use('/api/v1/wallets', walletRoutes);

app.use(errorMiddleware);

export default app;
