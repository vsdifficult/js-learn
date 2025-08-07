const express = require('express');
const dotenv = require('dotenv');
const todoRoutes = require('./routes/todo.routes');
const errorHandler = require('./middlewares/error.middleware');

const swaggerUi = require('swagger-ui-express');
const swaggerSpec = require('./docs/swagger');

dotenv.config();

const app = express();
app.use(express.json());

// Swagger по адресу /api-docs
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));
app.get('/', (req, res) => {
  res.send('Mini ToDo API is running. Try GET /api/todos');
});
app.use('/api/todos', todoRoutes);
app.use(errorHandler);

module.exports = app;
