/* eslint-disable */

import app from './app.js';
import { connect } from './config/db.config.js';

process.on('uncaughtException', (err) => {
  console.log('UNCAUGHT EXCEPTION! Shutting down...'.red.bold);
  console.log(err.name, err.message);
  process.exit(1);
});

app.set('port', process.env.PORT || 7000);

const server = app.listen(app.get('port'), async () => {
  await connect();
  console.log(`Server running at port ↔ ${server.address().port}`.cyan.bold);
});

process.on('unhandledRejection', (err) => {
  console.log('UNHANDLED REJECTION! Shutting down...'.red.bold);
  console.log(err.name, err.message);
  server.close(() => {
    process.exit(1);
  });
});
