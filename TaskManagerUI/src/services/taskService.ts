import axios from 'axios';
import { Task } from '../models/task';

const API_URL = 'https://localhost:44368/api/Tasks';

const taskService = {
    getAllTasks: async () => {
        const response = await axios.get(API_URL);
        return response.data;
    },
    addTask: async (task: Task) => {
        const response = await axios.post(API_URL, task);
        return response.data;
    },
    updateTask: async (id: number) => {
        const response = await axios.put(`${API_URL}/${id}`);
        return response.data;
    }
}

export default taskService;