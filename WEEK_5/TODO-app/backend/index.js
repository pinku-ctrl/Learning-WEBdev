const express = require('express');
const app = express();

// const bodyParser = require('body-parser')

// app.use(bodyParser.json())

app.use(express.json());

app.post('/todo', (req, res) => {
    
})

app.get('/todos', (req, res) => {
    
})

app.put('/completed', (req, res) => {
    
})
