import React from 'react'
import taskService from '../services/taskService';
import { Task } from '../models/task';
import { useState, useEffect } from 'react';
import TaskComponent from '../components/task';


const TaskPage: React.FC = () => {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [newTaskTitle, setNewTaskTitle] = useState<string>('');
    const [isAdding, setIsAdding] = useState<boolean>(false);


    const fetchTasks = async () => {
        try {
            const fetchedTasks = await taskService.getAllTasks();
            setTasks(fetchedTasks);
        } catch (error) {
            console.error('Error fetching tasks:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleAddTask = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!newTaskTitle.trim()) return;

        setIsAdding(true);
        try {
            const newTask: Omit<Task, 'id'> = {
                title: newTaskTitle.trim(),
                completed: false
            };
            await taskService.addTask(newTask as Task);
            setNewTaskTitle('');
            await fetchTasks();
        } catch (error) {
            console.error('Error adding task:', error);
        } finally {
            setIsAdding(false);
        }
    };

    const handleSetCompleted = async (id: number) => {
        try {
            await taskService.updateTask(id);
            await fetchTasks();
        } catch (error) {
            console.error('Error updating task:', error);
        }
    };

    useEffect(() => {   
        fetchTasks();
    }, []);

    if (loading) {
        return (
            <div>
                <h1 className='text-2xl font-bold mb-4'>Tasks</h1>
                <p>Loading...</p>
            </div>
        );
    }

    return(
        <div className='container mx-auto'>
            <h1 className='text-2xl font-bold mb-4 text-center mt-4'>Task Manager</h1>
            
            <form onSubmit={handleAddTask} className='mb-6 p-4'>
                <div className='flex gap-2 max-w-md mx-auto'>
                    <input
                        type="text"
                        value={newTaskTitle}
                        onChange={(e) => setNewTaskTitle(e.target.value)}
                        placeholder="Enter task title..."
                        className='flex-1 px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500'
                        disabled={isAdding}
                    />
                    <button
                        type="submit"
                        disabled={isAdding || !newTaskTitle.trim()}
                        className='px-6 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600 disabled:bg-gray-400 disabled:cursor-not-allowed'
                    >
                        {isAdding ? 'Adding...' : 'Add Task'}
                    </button>
                </div>
            </form>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4 p-4">
                {tasks.map(task => (
                    <TaskComponent
                        key={task.id}
                        id={task.id}
                        title={task.title}
                        completed={task.completed}
                        onSetCompleted={handleSetCompleted}
                    />
                ))}
            </div>
        </div>
    )
}

export default TaskPage;