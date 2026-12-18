const express = require('express');
const profileRoutes = require('./routes/profileRoutes');

const app = express();

app.use(express.json());

app.use('/api/profiles', profileRoutes);

app.use((req, res) => {
    res.status(404).json({ error: 'Route not found' });
});

app.use((err, req, res, next) => {
    const status = err.status ?? 500;
    let message = err.message;

    if (status === 400) message = 'Invalid JSON';
    if (status >= 500) message = 'Server error';

    res.status(status).json({ error: message });
});

app.listen(3000, () => {
    console.log('Server running on http://localhost:3000');
});