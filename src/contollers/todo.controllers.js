const services = require('../services/todo.services');


function getTodos(req, res)
{
    const todos = services.listTodos();
    res.json(todos);
} 

function postTodo(req, res)
{
    const todo = req.body;
    const newTodo = services.add(todo);
    res.json(newTodo);
}

function deleteTodo(req, res)
{
    const id = req.params.id;
    const todo = services.deleteById(id);
    res.json(todo);
}

function updateTodo(req, res)
{
    const id = req.params.id;
    const todo = req.body;
    const updatedTodo = services.updateById(id, todo);
    res.json(updatedTodo);
} 

module.exports = { getTodos, postTodo, deleteTodo, updateTodo };