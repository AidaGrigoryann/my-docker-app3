const express = require('express');
const mongoose = require('mongoose');

const app = express();

mongoose.connect('mongodb://mongo:pLkhRsqHqDEtapHVtRfVFokZTWeQNUuIb@containers-us-west-1.railway.app:XXXXX/mydbname?authSource=admin')
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.error('❌ MongoDB error:', err));

app.get('/', (req, res) => {
  res.send('Hello from Node + MongoDB with Docker!');
});

app.listen(3000, () => console.log('🚀 Server running on port 3000'));
