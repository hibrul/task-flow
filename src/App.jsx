import React, { useEffect, useState } from 'react'
import AppHeader from './components/AppHeader';
import TaskForm from './components/TaskForm';
import TaskList from './components/TaskList';

const App = () => {

  const[tasks, setTasks] = useState([])

  const handleAddtask = (newTask)=>{
    const updatedTasks = [...tasks, newTask]
    setTasks(updatedTasks);
    localStorage.setItem("tasks",JSON.stringify(updatedTasks))
  };

  const handleToggleComplete = (id)=>{
    const updatedTasks = tasks.map((task)=>{
      task.id=== id ? {...task, completed: !task.completed} : task
    });

    setTasks(updatedTasks)
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));



  }
  const handleDeleteTask = (id)=>{

    const updatedTasks = tasks.filter((task)=> task.id !== id)
    setTasks(updatedTasks)
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));


  }

  useEffect(()=>{
    const storeTasks = JSON.parse(localStorage.getItem("tasks")) || [];
    setTasks(storeTasks);

  },[]);


  return (
    <div className='min-h-screen bg-gray-100 py-8 px-4 sm:px-6'>

   <div className='max-w-3xl mx-auto'>
     <AppHeader/>
    <TaskForm onAddTask={handleAddtask} />

    <TaskList
    tasks={tasks}
    onToggleComplete={handleToggleComplete}
    onDeleteTask={handleDeleteTask}

    />
   </div>

    </div>
    
  );
};

export default App;