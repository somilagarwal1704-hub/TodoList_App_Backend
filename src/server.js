require('dotenv').config();
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const os = require('os');
const connectDB = require('./config/db');
const todoRoutes = require('./routes/todoRoutes');
const { notFound, errorHandler } = require('./middleware/errorHandler');

const app = express();

// This API is intended to be callable from local Expo clients on the same LAN.
app.use(cors({ origin: '*' }));
app.use(express.json());
app.use(morgan('dev'));

app.get('/', (req, res) => res.json({ status: 'ok', message: 'Todo API running' }));
app.use('/api/todos', todoRoutes);

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;
const HOST = process.env.HOST || '0.0.0.0';

function getLanAddresses() {
  return Object.values(os.networkInterfaces())
    .flatMap((interfaces) => interfaces || [])
    .filter((address) => address.family === 'IPv4' && !address.internal)
    .map((address) => address.address);
}

connectDB().then(() => {
  app.listen(PORT, HOST, () => {
    console.log(`Todo API listening on ${HOST}:${PORT}`);
    console.log(`Local URL: http://localhost:${PORT}`);
    for (const address of getLanAddresses()) {
      console.log(`LAN URL:   http://${address}:${PORT}`);
    }
  });
});
