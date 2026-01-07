import React from 'react';
import TaskItem from './taskItem';

const TaskList = ({tasks, onToggleComplete, onDeleteTask}) => {
    if(tasks.length===0){
         return (
        
       <div>
        No tasks found
       </div>
    );
 }
  return (
        
       <div>
            {tasks.map((task)=>{
                return(
                    <TaskItem
                key = {task.id}
                task={task}
                onToggleComplete={onToggleComplete}
                onDeleteTask={onDeleteTask}
                />

                )
            })}
       </div>
    );
   
};

export default TaskList;