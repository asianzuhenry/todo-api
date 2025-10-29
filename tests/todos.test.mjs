// sample tests/todos.test.js
const request = require('supertest');
const express = require('express');
const todosRouter = require('../src/routes/todos.mjs');

// describe('Todo Tests', () => { 
it('should fetch all todos', async () => {
    const app = express();
    app.use('/api/v1/todos', todosRouter);

    const response = await request(app).get('/api/v1/todos');
    expect(response.status).toBe(200);
})
//  })