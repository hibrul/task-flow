import React from 'react';

const TaskItem = ({task, onToggleComplete,onDeteleTask}) => {
    const formattedDate = new Date(task.createdAt).toLocaleDateString("en-US",{
        month: 'short',
        day: 'numeric',
        timeZone: 'Asia/Dhaka',

    });
    return (
        
        <div className='bg-white shadow p-4 rounded mb-4'>
            
            <h3 className='text-lg font-bold'>Task Title --{task.title}</h3>
            {task.category}
            {task.priority}
            {task.completed}
            <button onClick={()=>onToggleComplete(task.id)}></button>
            <button onClick={()=>onDeteleTask(task.id)}>Delete</button>
        </div>
    );
};

export default TaskItem;