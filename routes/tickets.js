let express = require('express');
let router = express.Router();
let Ticket = require('../models/ticket');

// 1. READ: Get all tickets (Sends JSON, not HTML)
router.get('/', async (req, res) => {
    try {
        const TicketList = await Ticket.find();
        res.json(TicketList); // Angular will use this data
    } catch (err) {
        res.status(500).json({ error: 'Error on Server' });
    }
});

// 2. SHOW ADD FORM (Not needed in Angular, but keep if you want)
router.get('/add', (req, res) => {
    res.json({ message: "This is handled by Angular" });
});

// 3. CREATE: Save new ticket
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

// 4. SHOW EDIT FORM (Get one ticket)
router.get('/edit/:id', async (req, res) => {
    try {
        const ticket = await Ticket.findById(req.params.id);
        res.json(ticket); // Sends the ticket data
    } catch (err) {
        res.status(500).json({ error: 'Error on Server' });
    }
});

// 5. UPDATE: Save update
router.put('/edit/:id', async (req, res) => { // NOTE: Use PUT for Angular updates
    try {
        await Ticket.findByIdAndUpdate(req.params.id, req.body);
        res.json({ message: 'Ticket updated' });
    } catch (err) {
        res.status(400).json({ error: 'Error updating ticket' });
    }
});

// 6. DELETE: Delete ticket
router.delete('/delete/:id', async (req, res) => { // NOTE: Use DELETE for Angular
    try {
        await Ticket.findByIdAndDelete(req.params.id);
        res.json({ message: 'Ticket deleted' });
    } catch (err) {
        res.status(500).json({ error: 'Error deleting ticket' });
    }
});

module.exports = router;