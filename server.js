const express = require('express');
const path = require('path');

const todosRouter =require('./src/routes/todos.mjs');

const __dirname = path.resolve();

const app = express();
const PORT = process.env.PORT || 3000;



app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

app.get('/', (req, res) => {
    // res.send("Hello from the backend!")
    res.sendFile('index.html', { root: path.join(__dirname, 'public')});
})

app.use('/api/v1/todos', todosRouter)

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
})