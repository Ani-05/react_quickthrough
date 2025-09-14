import { Button } from "@mui/material"

const TaskCard = ({task, handleDelete}) => {
  return (
    
      <li style={{display: "flex", justifyContent: "space-between", alignItems: "center"}}>
            <span>{task.id} - {task.name}</span>
            <Button 
              onClick={() => handleDelete(task.id)} 
              variant="contained" 
              color="error"
            >
              Delete
            </Button>
          </li>
   
  )
}

export default TaskCard
