const express = require('express');
const router = express.Router();
const controllers = require('../contollers/todo.controllers');

router.get('/todos', controllers.getTodos);
router.post('/todos', controllers.postTodo);
router.delete('/todos/:id', controllers.deleteTodo);
router.put('/todos/:id', controllers.updateTodo);

module.exports = router;