// //Xaiver Leung - Part 1
// const mongoose = require('mongoose');

// // creates a blueprint for a ticket
// class Ticket{
//     //runs when a new ticket is create and save it 
//     constructor (title, category, location, priority, description){
//         this.title = title;
//         this.category = category;
//         this.location = location;
//         this.priority = priority;
//         this.description = description;
//         this.dateSubmitted = new Date();
//     }
// }

// //ticket avaliable to other file
// module.exports = mongoose.model('Ticket', ticketSchema, 'Tickets');

//Mohammed Daneyal Mazher - Part 2

const mongoose = require('mongoose');

const ticketSchema = new mongoose.Schema({
    title: {type: String, required: true},
    category: {type: String, required: true},
    location: {type: String, required: true},
    priority: {type: String, required: true},
    description: {type: String, required: true},
    dateSubmitted: {type: Date, default: Date.now}
});

module.exports = mongoose.model('Ticket', ticketSchema);