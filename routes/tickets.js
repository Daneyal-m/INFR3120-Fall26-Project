//import express to handle routing
let express = require('express');
let router = express.Router();
let mongoose = require('mongoose');

//import ticket model
let Ticket = require('../models/ticket');
const authMiddleware = require('../middleware/authMiddleware');

//show the ticket table
router.get('/', async (req, res, next) => {
    try {
        //get all tickets from the database
        const TicketList = await Ticket.find();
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
    } catch (err) {
        console.error(err);
        res.render('Tickets/list', { title: 'Tickets', error: 'Error on Server' });
    }
});

//save new ticket
router.post('/add', authMiddleware, async (req, res, next) => {
    try {
        //create the new ticket
        let newTicket = Ticket({
            "title": req.body.title,
            "category": req.body.category,
            "location": req.body.location,
            "priority": req.body.priority,
            "description": req.body.description
        });

        //save the ticket
        Ticket.create(newTicket).then(() => {
            res.redirect('/');
        });
    } catch (err) {
        console.error(err);
        res.render('Tickets/list', { title: 'Tickets', error: 'Error on Server' });
    }
});

//show edit form
router.get('/edit/:id', authMiddleware, async (req, res, next) => {
    try {
        //find the specific ticket using its ID
        const ticket = await Ticket.findById(req.params.id);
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
    } catch (err) {
        console.error(err);
        res.redirect('/tickets');
    }
});

module.exports = router;