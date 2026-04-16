/* This server.js file sets up a simple Express server to serve the static files of the website
 and handle the login functionality. It listens for POST requests to the /api/login endpoint, 
 validates the email format, and responds with a success or error message accordingly. 
 The server runs on port 3000.*/
const express = require('express');
const path = require('path');
const app = express();
app.use(express.static('website'));
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/login', (req, res) => {
    const { email } = req.body;

    if (!email || !email.includes('@') || !email.includes('.com')) {
        return res.status(400).json({ success: false, message: 'Please enter a valid email address.' });
    }

    res.json({ success: true, message: 'Login successful. Enjoy your full access!' });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
