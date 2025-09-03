const express = require('express');
const app = express();
const PORT = 3000;

app.get('/', (req, res) => {
  res.send('Running on a basic K8s cluster');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
