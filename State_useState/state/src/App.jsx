import { useState } from 'react'
import { Button, Container } from "@mui/material";
import { Box } from "@mui/material";
import './App.css'

function App() {
  //useState allows you to change the state and set it in case of nay change in the function
  const [count, setCount] = useState(0);
  const [tasks, setTasks] = useState([
    { id: 1001, name: "Anita Mukherjee", completed: true },
    { id: 1002, name: "Rishita Rani", completed: false },
    { id: 1003, name: "Ankur Sen", completed: true },
  ]);
  const [show, setShow] = useState(true);

  function addClick() {
    setCount(count + 1);
  }

  function subClick() {
    setCount(prev => (prev > 0 ? prev - 1 : 0));
  }

  function clickReset() {
    setCount(0);
  }

  function handleDelete(id) {
    setTasks(tasks.filter(task => id !== task.id))
  }

  return (
    <>
      <Container sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-start",
        width: "50vh",
        height: "100vh",
        alignItems: "center",
        gap: 1,

      }}>

        <Box sx={
          {
            p: 10,
            border: "2px solid black",
            borderRadius: "10px",
            textAlign: "center"
          }
        }>
          <p style={{ fontWeight: "bold", padding: "2px", fontSize: "20px" }}>Count: {count}</p>
          <Box sx={{ display: "flex", justifyContent: "center", gap: 2, mt: 2 }}>
            <Button onClick={addClick} className='add' variant="contained" color='success'>Add</Button>
            <Button onClick={subClick} className='sub' variant="contained" color='error' disabled={count == 0}>Sub</Button>
            <Button onClick={clickReset} className='reset' variant="contained" sx={{ color: "white", background: "blue" }}>Reset</Button>
          </Box>
        </Box>

        <Box sx={
          {
            p: 10,
            textAlign: "left",
            width: "100vh",
            alignItems: "flex-start"
          }}>
          <Box sx={{ display: "flex", flexDirection: "row", gap: 3 }}>
            <Button onClick={() => setShow(!show)} className='show' variant="contained" color='success'>Toggle</Button>

          </Box>

          <h1>Task List</h1>
          <ul style={{ paddingLeft: "20px", margin: 0, listStyle: "none" }}>
            {show && tasks.map((task) => (
              <li key={task.id} style={{ marginBottom: "10px", display: "flex", flexDirection: "row" }}>
                <span
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    backgroundColor: "pink",
                    padding: "6px 10px",
                    borderRadius: "6px",
                    marginRight: "10px",
                    width: "500px",
                  }}
                >
                  {task.id} - {task.name}
                </span>
                <Button variant="contained" color="error" onClick={() => handleDelete(task.id)}>
                  Delete
                </Button>
              </li>
            ))}
          </ul>

        </Box>

      </Container>
    </>
  )
}

export default App;
