import mongoose from 'mongoose';

const devEnv = process.env.NODE_ENV !== 'production';
const { DATABASE_LOCAL } = process.env;

const conStr = devEnv ? DATABASE_LOCAL : '';

export const connect = async () => {
  try {
    const con = await mongoose.connect(conStr);

    console.log(`Database Connected ↔ ${con.connection.port}`.gray.bold);
    return;
  } catch (ex) {
    throw ex;
  }
};

mongoose.set('strictQuery', false);

const db = mongoose.connection;

db.on('disconnected', () => {
  console.log('Database disconnected'.strikethrough);
});

db.on('error', (err) => {
  console.log(err);
});

db.once('open', () => {
  console.log('MongoDB connected'.random.bold);
});
