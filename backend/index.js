const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcrypt');
const UserModel = require('./models/UserModel');
const path = require('path');
const jwt = require('jsonwebtoken');

const app = express();
app.use(express.json());
app.use(cors({
    origin: ['http://localhost:3000'],
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true
}));

// Serve static files from the React frontend app
app.use(express.static(path.join(__dirname, '../frontend/build')));

// Database connection
mongoose.connect('mongodb://localhost:27017/gadgetgalexy', { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => console.log('MongoDB Is Connected'))
    .catch(err => console.error('MongoDB connection error:', err));

// Signup API
app.post('/signup', async (req, res) => {
    const { name, phone, address, email, password } = req.body;
    try {
        const existingUser = await UserModel.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ error: 'User already exists' });
        }
        const hash = await bcrypt.hash(password, 10);
        // Fix: phone was extracted from req.body but mobile was used in schema
        const newUser = new UserModel({ name, mobile: phone, address, email, password: hash });
        await newUser.save();
        res.json(newUser);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Login API
app.post('/login', async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await UserModel.findOne({ email });
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        const passwordMatch = await bcrypt.compare(password, user.password);
        if (!passwordMatch) {
            return res.status(401).json({ error: 'Invalid password' });
        }
        const token = jwt.sign({ email: user.email, name: user.name }, "jwt-secret-key", { expiresIn: "1d" });
        res.cookie('token', token);
        res.json({ success: true, token });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Add to Cart API
app.post('/add-to-cart', async (req, res) => {
    const { email, product } = req.body;
    try {
        const user = await UserModel.findOne({ email });
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        // Check if product already exists in cart? (Optional, maybe just push for now or increment quantity)
        // Simple implementation: push to array
        const productWithId = { ...product, _id: new mongoose.Types.ObjectId() };
        user.cart.push(productWithId);
        await user.save();
        res.json({ success: true, cart: user.cart });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Get Cart API
app.post('/get-cart', async (req, res) => {
    const { email } = req.body;
    try {
        const user = await UserModel.findOne({ email });
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        res.json({ cart: user.cart });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Remove from Cart API
app.post('/remove-from-cart', async (req, res) => {
    const { email, productId } = req.body; // Assuming product has an id or unique identifier
    try {
        const user = await UserModel.findOne({ email });
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        // Filter out the item
        user.cart = user.cart.filter(item => item.id !== productId && item._id !== productId);
        await user.save();
        res.json({ success: true, cart: user.cart });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Add to Wishlist API
app.post('/add-to-wishlist', async (req, res) => {
    const { email, product } = req.body;
    try {
        const user = await UserModel.findOne({ email });
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        // Check if product already exists
        const exists = user.wishlist.find(item => item.name === product.name);
        if (exists) {
            return res.json({ success: true, message: "Already in wishlist", wishlist: user.wishlist });
        }
        const productWithId = { ...product, _id: new mongoose.Types.ObjectId() };
        user.wishlist.push(productWithId);
        await user.save();
        res.json({ success: true, wishlist: user.wishlist });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Get Wishlist API
app.post('/get-wishlist', async (req, res) => {
    const { email } = req.body;
    try {
        const user = await UserModel.findOne({ email });
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        res.json({ wishlist: user.wishlist });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Remove from Wishlist API
app.post('/remove-from-wishlist', async (req, res) => {
    const { email, productId } = req.body;
    try {
        const user = await UserModel.findOne({ email });
        if (!user) {
            return res.status(404).json({ error: 'User not found' });
        }
        user.wishlist = user.wishlist.filter(item => item.id !== productId && item._id.toString() !== productId.toString());
        await user.save();
        res.json({ success: true, wishlist: user.wishlist });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Anything that doesn't match the above routes, send back index.html
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '../frontend/build/index.html'));
});

const PORT = process.env.PORT || 3005;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
