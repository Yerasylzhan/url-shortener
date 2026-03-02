const express = require('express');
const cors = require('cors');
const linkRoutes = require('./routes/link.routes');
const redirectRoute = require('./routes/redirect.routes');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.use('/api/links', linkRoutes);
app.use('/', redirectRoute);

app.use((err, _req, res, _next) => {
  console.error('[Error]', err.message);
  res.status(err.status || 500).json({
    success: false,
    error: err.message || 'Internal Server Error',
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});

module.exports = app;
