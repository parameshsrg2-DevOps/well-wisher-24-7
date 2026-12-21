const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const path = require('path');

dotenv.config();

const app = express();
const PORT = process.env.SERVER_PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server is running' });
});

// Services API
app.get('/api/services', (req, res) => {
  const services = [
    { id: 'termites', name: 'Termite Control', description: 'Termite prevention and treatment' },
    { id: 'cockroaches', name: 'Cockroach Control', description: 'Cockroach elimination services' },
    { id: 'bedbugs', name: 'Bed Bug Control', description: 'Bed bug treatment and removal' },
    { id: 'mosquito', name: 'Mosquito Control', description: 'Mosquito reduction and prevention' },
    { id: 'rodent', name: 'Rodent Control', description: 'Rat and mouse control' },
    { id: 'ants', name: 'Ant Control', description: 'Ant infestation treatment' },
    { id: 'lizard', name: 'Lizard Control', description: 'Lizard removal services' },
    { id: 'termpiping', name: 'Termite Piping System', description: 'Long-term termite protection system' },
    { id: 'waterproofing', name: 'Waterproofing Services', description: 'Water seepage prevention' },
    { id: 'painting', name: 'Painting Services', description: 'Interior and exterior painting' }
  ];
  res.json(services);
});

// Bookings API
app.post('/api/bookings', (req, res) => {
  const booking = req.body;
  // In a real implementation, this would save to the database
  console.log('New booking received:', booking);
  res.status(201).json({ message: 'Booking received successfully', bookingId: Date.now() });
});

// Contact API
app.post('/api/contact', (req, res) => {
  const contact = req.body;
  console.log('Contact form submission:', contact);
  res.status(201).json({ message: 'Message received successfully' });
});

// Login API (placeholder)
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  // In production, validate against database
  if (username && password) {
    res.json({
      message: 'Login successful',
      token: 'mock-jwt-token',
      user: { username, role: 'customer' }
    });
  } else {
    res.status(401).json({ message: 'Invalid credentials' });
  }
});

// Lead capture API
app.post('/api/leads', (req, res) => {
  const lead = req.body;
  console.log('New lead captured:', lead);
  res.status(201).json({ message: 'Lead captured successfully', leadId: Date.now() });
});

// Get all routes
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../client/build/index.html'));
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});