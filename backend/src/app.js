const express = require('express');
const app = express();
const db = require("./models");

const cors = require('cors');  
const userRoutes = require('./routes/user.route');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

// Sync DB
db.sequelize.sync().then(() => {
  console.log("✅ Database synced");
});


app.use('/api/users', userRoutes);


module.exports = app;

