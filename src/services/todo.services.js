const { repo } = require('../repositories/todo.repositories');

function listTodos()
{
    return repo.getAll();
}

function getById(id)
{
    return repo.getById(id);
}

function add(todo)
{
    if (!title || typeof titile !== 'string')
    {
        throw new Error('title is required');
    }
    return repo.add(todo);
}

function deleteById(id)
{
    const result = repo.deleteById(id);
    if (!result) throw new Error('Todo not found');
    return result;
}

function updateById(id, todo)
{
    return repo.updateById(id, todo);
}

module.exports = { listTodos, getById, add, deleteById, updateById };