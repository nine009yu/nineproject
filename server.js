const express = require('express');
const app = express();
const path = require('path');
const PORT = process.env.PORT || 5500;

// Serve static files from the current directory
app.use(express.static(path.join(__dirname, '')));

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});