//import ticket and express
let express = require('express');
let router = express.Router();
let Ticket = require('../models/ticket');

//login protection middleware
const authMiddleware = require('../middleware/auth');

//READ: Get all tickets (Sends JSON, not HTML)
router.get('/', async (req, res) => {
    try {
        const TicketList = await Ticket.find();
        res.json(TicketList); // Angular will use this data
    } catch (err) {
        res.status(500).json({ error: 'Error on Server' });
    }
});

//CREATE: Save new ticket
router.post('/add', async (req, res) => {
    try {
        let newTicket = Ticket({
            title: req.body.title,
            category: req.body.category,
            location: req.body.location,
            priority: req.body.priority,
            description: req.body.description
        });
        const savedTicket = await newTicket.save();
        res.status(201).json(savedTicket); // Sends the saved ticket back
    } catch (err) {
        res.status(400).json({ error: 'Error creating ticket' });
    }
});

//SHOW EDIT FORM
router.get('/edit/:id', async (req, res) => {
    try {
        const ticket = await Ticket.findById(req.params.id);
        res.json(ticket); // Sends the ticket data
    } catch (err) {
        res.status(500).json({ error: 'Error on Server' });
    }
});

//UPDATE: Save update (add authMiddleware)
router.put('/edit/:id', authMiddleware, async (req, res) => { // NOTE: Use PUT for Angular updates
    try {
        await Ticket.findByIdAndUpdate(req.params.id, req.body);
        res.json({ message: 'Ticket updated' });
    } catch (err) {
        res.status(400).json({ error: 'Error updating ticket' });
    }
});

//DELETE: Delete ticket (add authMiddleware)
router.delete('/delete/:id', authMiddleware, async (req, res) => { // NOTE: Use DELETE for Angular
    try {
        await Ticket.findByIdAndDelete(req.params.id);
        res.json({ message: 'Ticket deleted' });
    } catch (err) {
        res.status(500).json({ error: 'Error deleting ticket' });
    }
});

module.exports = router;