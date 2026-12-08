const express = require('express');
const bcrypt = require('bcryptjs');
const User = require('../models/user');
const jwt = require('jsonwebtoken');

const router = express.Router();

router.post('/register', async (req, res) => {
    try{
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({message: 'All fields are required'});
        }

        const existingUser = await User.findOne({ email: email.toLowerCase() });
        if (existingUser) {
            return res.status(409).json({message: 'User already exists'});
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await User.create({ name, email, password: hashedPassword });

        res.status(201).json({message: 'User registered successfully'});
    } catch (err) {
        res.status(500).json({message: 'Server error', error: err.message});
    }
});

router.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        if(!email || !password){
            return res.status(400).json({message: 'All fields are required'});
        }

        const user = await User.findOne({ email: email.toLowerCase() });
        if(!user){
            return res.status(401).json({message: 'Invalid credentials'});
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if(!isMatch){
            return res.status(401).json({message: 'Invalid credentials'});
        }

        const token = jwt.sign(
            {id: user._id, name: user.name },
            process.env.JWT_SECRET,
            { expiresIn: '2h' }
        )

        res.cookie('token', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
    maxAge: 2 * 60 * 60 * 1000,
    path: '/'
});

        res.json({ token: token, user: { id: user._id, name: user.name, email: user.email } });
    } catch (err) {
        res.status(500).json({message: 'Server error', error: err.message});
    }
});

router.get('/logout', (req, res) => {
    res.clearCookie('token', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'lax',
        path: '/'
    });

    res.redirect('https://fixit-frontend-80mn.onrender.com/login');
});

module.exports = router;

