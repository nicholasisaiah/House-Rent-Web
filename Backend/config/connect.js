const mongoose = require('mongoose');

let cachedPromise = null;

const connectDB = async () => {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  const mongoUri =
    process.env.MONGO_DB ||
    process.env.MONGO_URI ||
    'mongodb://127.0.0.1:27017/HouseRent';

  if (!cachedPromise) {
    cachedPromise = mongoose
      .connect(mongoUri)
      .then((conn) => {
        console.log('Connected to MongoDB');
        return conn;
      })
      .catch((err) => {
        cachedPromise = null;
        console.error(`Could not connect to MongoDB: ${err}`);
        throw err;
      });
  }

  return cachedPromise;
};

module.exports = connectDB;
