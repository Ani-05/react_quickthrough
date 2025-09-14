import React from 'react'
import { Button } from '@mui/material';
import { useState } from 'react';
import TaskCard from './TaskCard';


const TaskList = (props) => {
    
    const [tasks, setTasks] = useState([
    { id: 1001, name: "Anita Mukherjee", completed: true },
    { id: 1002, name: "Rishita Rani", completed: false },
    { id: 1003, name: "Ankur Sen", completed: true },
  ]);
  const [show, setShow] = useState(true);

  function handleDelete(id) {
    setTasks(tasks.filter(task => task.id !== id));
  }
  return (
    <>
      <h1>Task List {props.title} {props.subtitle}</h1>
      
      <Button 
        className='Trigger' 
        onClick={() => setShow(!show)} 
        variant='contained' 
        color='error'sx={{width:"100px"}}
      >
        Toggle
      </Button>

      <ul style={{display:"flex", flexDirection:"column", gap: "10px", padding: 0, listStyle: "none"}}>
        {show && tasks.map((task) => (
          <TaskCard key={task.id} task={task} handleDelete={handleDelete}/>
        ))}
      </ul>
    </>
  )
}

export default TaskList
