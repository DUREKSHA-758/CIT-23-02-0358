const express = require('express');
const { MongoClient } = require('mongodb');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;
const MONGO_URL = 'mongodb://countdown-db:27017';
const DB_NAME = 'countdown_db';

app.use(cors());
app.use(express.json());
app.use(express.static('public'));

let db;

// Connect to MongoDB
MongoClient.connect(MONGO_URL)
  .then(client => {
    console.log('Connected to MongoDB');
    db = client.db(DB_NAME);
  })
  .catch(error => console.error('MongoDB connection error:', error));

// Routes
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Get all events
app.get('/api/events', async (req, res) => {
  try {
    const events = await db.collection('events').find({}).toArray();
    res.json(events);
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch events' });
  }
});

// Create new event
app.post('/api/events', async (req, res) => {
  try {
    const { name, date, description } = req.body;
    const event = {
      name,
      date: new Date(date),
      description,
      created: new Date()
    };
    const result = await db.collection('events').insertOne(event);
    res.json({ id: result.insertedId, ...event });
  } catch (error) {
    res.status(500).json({ error: 'Failed to create event' });
  }
});

// Delete event
app.delete('/api/events/:id', async (req, res) => {
  try {
    const { ObjectId } = require('mongodb');
    await db.collection('events').deleteOne({ _id: new ObjectId(req.params.id) });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: 'Failed to delete event' });
  }
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Server running on port ${PORT}`);
});
