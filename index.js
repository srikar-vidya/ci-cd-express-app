const express = require('express');
const app = express();
const port = 3000;
app.use(express.json());
app.get("/", (req, res) => {
  res.status(200).send("CI/CD Pipeline Working 🚀");
});
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = app;