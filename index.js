require('dotenv').config();

const connectDB = require('./config/db');
const express = require('express');

const cors = require('cors');
const cookieParser = require('cookie-parser');

//brings in the ticket blueprint
const Ticket = require('./models/ticket');

const app = express();
app.use(cookieParser());
const PORT = process.env.PORT || 3000;

// allow the angular app to access the API (CORS)
const allowedOrigins = ['http://localhost:4200'];
if (process.env.CLIENT_URL) {
  allowedOrigins.push(process.env.CLIENT_URL);
}
app.use(cors({
  origin: allowedOrigins,
  credentials: true,
}));


app.use(express.json());
app.use('/api/auth', require('./routes/auth'));

//use the ticket route
app.use('/tickets', require('./routes/tickets'));

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`FixIT server running on http://localhost:${PORT}`);
  });
});
