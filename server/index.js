require("dotenv").config();
const express = require("express");
const cors = require('cors');
const app = express();
const db = require("./config/database");
const routers = require("./routers/auth");
// DB Connection
db.connect();

app.use(express.json());
app.use(cors())
app.use('/api/v1', routers);

app.get('/', (req, res) => {
  res.send("Hello World");
});

app.listen(process.env.PORT, () => {
  console.log(`server listening on port ${process.env.PORT}`);
});
