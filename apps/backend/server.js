import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors());
app.use(express.json());

// Mock data store
const mockData = {
  accounts: [
    { id: '1', name: 'Cash Account', type: 'Asset', balance: 10000 },
    { id: '2', name: 'Sales Account', type: 'Revenue', balance: 50000 }
  ],
  transactions: [
    { id: '1', description: 'Opening balance', amount: 10000, date: '2024-01-01' },
    { id: '2', description: 'Sales', amount: 5000, date: '2024-01-15' }
  ]
};

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// GET all items of an entity
app.get('/api/:entity', (req, res) => {
  const { entity } = req.params;
  const data = mockData[entity];
  
  if (!data) {
    return res.status(404).json({ error: `Entity '${entity}' not found` });
  }
  
  res.json(data);
});

// GET single item by ID
app.get('/api/:entity/:id', (req, res) => {
  const { entity, id } = req.params;
  const data = mockData[entity];
  
  if (!data) {
    return res.status(404).json({ error: `Entity '${entity}' not found` });
  }
  
  const item = data.find(d => d.id === id);
  if (!item) {
    return res.status(404).json({ error: `Item with id '${id}' not found` });
  }
  
  res.json(item);
});

// POST create new item
app.post('/api/:entity', (req, res) => {
  const { entity } = req.params;
  const data = mockData[entity];
  
  if (!data) {
    return res.status(404).json({ error: `Entity '${entity}' not found` });
  }
  
  const newItem = {
    id: String(Math.max(...data.map(d => parseInt(d.id)), 0) + 1),
    ...req.body,
    createdAt: new Date().toISOString()
  };
  
  data.push(newItem);
  res.status(201).json(newItem);
});

// PUT update item
app.put('/api/:entity/:id', (req, res) => {
  const { entity, id } = req.params;
  const data = mockData[entity];
  
  if (!data) {
    return res.status(404).json({ error: `Entity '${entity}' not found` });
  }
  
  const index = data.findIndex(d => d.id === id);
  if (index === -1) {
    return res.status(404).json({ error: `Item with id '${id}' not found` });
  }
  
  data[index] = { ...data[index], ...req.body, updatedAt: new Date().toISOString() };
  res.json(data[index]);
});

// DELETE item
app.delete('/api/:entity/:id', (req, res) => {
  const { entity, id } = req.params;
  const data = mockData[entity];
  
  if (!data) {
    return res.status(404).json({ error: `Entity '${entity}' not found` });
  }
  
  const index = data.findIndex(d => d.id === id);
  if (index === -1) {
    return res.status(404).json({ error: `Item with id '${id}' not found` });
  }
  
  const deleted = data.splice(index, 1);
  res.json(deleted[0]);
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ error: err.message });
});

// Start server
app.listen(PORT, () => {
  console.log(`✓ Backend server running on http://localhost:${PORT}`);
  console.log(`✓ Health check: http://localhost:${PORT}/health`);
});
