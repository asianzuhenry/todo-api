const express = require('express');

const todosRouter = express.Router();

let todos = [
    { id: 1, task: 'Buy groceries' },
    { id: 2, task: 'Walk the dog' },
    { id: 3, task: 'Read a book' }
];

// Get all todos
todosRouter.get('/', (req, res) => {
    res.status(200).json(todos);
});


module.exports = todosRouter;