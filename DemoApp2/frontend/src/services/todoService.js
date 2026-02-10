import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const todoService = {
  // Get all todos
  getAllTodos: async () => {
    const response = await api.get('/todo');
    return response.data;
  },

  // Get single todo
  getTodoById: async (id) => {
    const response = await api.get(`/todo/${id}`);
    return response.data;
  },

  // Create new todo
  createTodo: async (todo) => {
    const response = await api.post('/todo', todo);
    return response.data;
  },

  // Update todo
  updateTodo: async (id, todo) => {
    const response = await api.put(`/todo/${id}`, todo);
    return response.data;
  },

  // Delete todo
  deleteTodo: async (id) => {
    const response = await api.delete(`/todo/${id}`);
    return response.data;
  },
};

export default todoService;