const express = require('express');
const app = express();
const registerRoutes = require('./app');
const dotenv =  require('dotenv');
const cors = require('cors');
dotenv.config();
const PORT = process.env.PORT || 8080;

//enable cors
app.use(cors());

app.use(express.json());

//routes
registerRoutes(app);

app.get('/', (req, res) => {
  res.sendFile(__dirname + '/index.html');
})

app.listen(PORT, () => {
  console.log(`app listening on port ${PORT}`)
})