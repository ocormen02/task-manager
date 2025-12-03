import React from 'react'

type TaskProps = {
    id: number;
    title: string;
    completed: boolean;
    onSetCompleted: (id: number) => void;
}

const Task: React.FC<TaskProps> = ({ id, title, completed, onSetCompleted }) => {

    const handleChangeStatus = (id: number) => {
        onSetCompleted(id);
    }

    return(
        <div className='rounded-md p-4 bg-white shadow-md'>
            <div className='flex justify-between items-center mb-2'>
                <span className='text-sm text-gray-500'>{completed ? 'Completed' : 'Pending'}</span>
            </div>
            <h3 className='text-lg font-medium'>{title}</h3>
            <div className='flex justify-end mt-4'>
                <button 
                    onClick={() => handleChangeStatus(id)} 
                    className='bg-blue-500 text-white px-2 py-1 rounded-md disabled:bg-gray-400 disabled:cursor-not-allowed'
                    disabled={completed}
                >
                        {completed ? 'Completed' : 'Complete Task'}
                </button>
            </div>
        </div>

    );
}

export default Task;