let express = require('express');
let router = express.Router();
let Ticket = require('../models/ticket');
const authMiddleware = require('../middleware/authMiddleware');

// 1. READ: Get all tickets (Sends JSON, not HTML)
router.get('/', async (req, res) => {
    try {
        const TicketList = await Ticket.find();
<<<<<<< HEAD
        res.json(TicketList); // Angular will use this data
=======
        res.render('Tickets/list', {
            title: 'Tickets',
            TicketList: TicketList
        });
    } catch (err) { //catch error
        console.log(err);
        res.render('Tickets/list', { title: 'Tickets', error: 'Error on Server' });
    }
});

//show add form
router.get('/add', authMiddleware, async (req, res, next) => {
    try {
        //show add form page
        res.render('Tickets/add', { 
            title: 'Add Ticket'
        });
>>>>>>> 7961e99c9faa65ba591a8f8c8829f186bfe98fdf
    } catch (err) {
        res.status(500).json({ error: 'Error on Server' });
    }
});

<<<<<<< HEAD
// 2. SHOW ADD FORM (Not needed in Angular, but keep if you want)
router.get('/add', (req, res) => {
    res.json({ message: "This is handled by Angular" });
});

// 3. CREATE: Save new ticket
router.post('/add', async (req, res) => {
=======
//save new ticket
router.post('/add', authMiddleware, async (req, res, next) => {
>>>>>>> 7961e99c9faa65ba591a8f8c8829f186bfe98fdf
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

<<<<<<< HEAD
// 4. SHOW EDIT FORM (Get one ticket)
router.get('/edit/:id', async (req, res) => {
=======
//show edit form
router.get('/edit/:id', authMiddleware, async (req, res, next) => {
>>>>>>> 7961e99c9faa65ba591a8f8c8829f186bfe98fdf
    try {
        const ticket = await Ticket.findById(req.params.id);
<<<<<<< HEAD
        res.json(ticket); // Sends the ticket data
=======
        //show edit page and include the ticket data
        res.render('Tickets/edit', {
            title: 'Edit Ticket',
            Ticket: ticket
        });
    } catch (err) { //error
        console.error(err);
        res.redirect('/tickets');
    }
});

//save update
router.post('/edit/:id', authMiddleware, async (req, res, next) => {
    try {
        //find ticket ticket by ID and update the new data
        await Ticket.findByIdAndUpdate(req.params.id, {
            "title": req.body.title,
            "category": req.body.category,
            "location": req.body.location,
            "priority": req.body.priority,
            "description": req.body.description
        });
        res.redirect('/');
    } catch (err) { //error
        console.error(err);
        res.redirect('/tickets');
    }
});

// DELETE TICKET
router.get('/delete/:id', authMiddleware, async (req, res, next) => {
    try {
        //find the ticket id and delete it
        await Ticket.findByIdAndDelete(req.params.id);
        res.redirect('/');
>>>>>>> 7961e99c9faa65ba591a8f8c8829f186bfe98fdf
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