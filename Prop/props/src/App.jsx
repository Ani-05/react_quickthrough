import { useState } from 'react';
import { Button, Container } from "@mui/material";
import './App.css';
import Header from "./components/Header";
import TaskList from './components/TaskList';

function App() {
 

  return (
    <Container sx={{
      display:"flex",
      justifyContent:"center",
      alignContent:"center",
      padding:4,
      flexDirection:"column"
    }}>
      <Header />
      <TaskList title="Random" subtitle="text" />
    </Container>
  );
}

export default App;
