require('dotenv').config();

const connectDB = require('./config/db');
const express = require('express');
const path = require('path');
const cors = require('cors');

//brings in the ticket blueprint
const Ticket = require('./models/ticket');

const app = express();
const PORT = process.env.PORT || 3000;

// allow the angular app to access the API (CORS)
const allowedOrigins = ['http://localhost:4200'];
if (process.env.CLIENT_URL) {
  allowedOrigins.push(process.env.CLIENT_URL);
}
app.use(cors({origin: allowedOrigins}));

// Set EJS as the templating engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware to parse form data and serve static files (CSS, images)
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

app.use(express.json());
app.use('/api/auth', require('./routes/auth'));


//loads the home page and sends the list of tickets to it
app.get('/', async (req, res) => {
  const tickets = await Ticket.find().sort({ dateSubmitted: -1 });
  res.render('index', { title: 'Home', tickets: tickets });
});

//shows and load the submission form page
app.get('/tickets/new', (req, res) => {
  res.render('ticket', { title: 'Submit Ticket' });
});

//runs when the submit buton is clicked
app.post('/tickets', async(req, res) => {
  //builds a new ticket form
  try{
    await Ticket.create({
        title: req.body.title,
        category: req.body.category,
        location: req.body.location,
        priority: req.body.priority,
        description: req.body.description
  });
  res.redirect('/');
  } catch (err) {
    res.status(400).send('Error creating ticket: ' + err.message);
  }
});


connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`FixIT server running on http://localhost:${PORT}`);
  });
});
