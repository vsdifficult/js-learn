
const { get } = require('http');
const { todos } = require('../models/todo.models')

function getAll()
{ 
    return todos; 
} 

function getById(id)
{
    return todos.find((todo) => todo.id === id);
} 

function add(todo)
{
    todo.id = nextId++;
    todos.push(todo);
} 

function deleteById(id)
{
    todos = todos.filter((todo) => todo.id !== id);
}

function updateById(id, todo)
{
    const index = todos.findIndex((todo) => todo.id === id);
    if (index !== -1) {
        todos[index] = todo;
    }
} 

module.exports = { getAll, getById, add, deleteById, updateById }; 