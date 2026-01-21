import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Typography, List, ListItem, ListItemText, Chip } from '@mui/material';

const TaskList = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const fetchTasks = async () => {
      // For simplicity, fetch tasks from all projects or adjust
      // This is a placeholder; in real app, might need to fetch all tasks
      setTasks([]); // Placeholder
    };
    fetchTasks();
  }, []);

  return (
    <div>
      <Typography variant="h4" component="h1" gutterBottom>
        All Tasks
      </Typography>
      <List>
        {tasks.map(task => (
          <ListItem key={task._id} divider>
            <ListItemText
              primary={task.title}
              secondary={`Project: ${task.project} | Status: ${task.status}`}
            />
            <Chip label={task.priority} color={task.priority === 'high' ? 'error' : task.priority === 'medium' ? 'warning' : 'success'} />
          </ListItem>
        ))}
      </List>
      {tasks.length === 0 && <Typography>No tasks found. Add tasks to projects.</Typography>}
    </div>
  );
};

export default TaskList;