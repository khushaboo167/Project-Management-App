import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';
import { Typography, Card, CardContent, List, ListItem, ListItemText, Button, TextField, Dialog, DialogTitle, DialogContent, DialogActions, Select, MenuItem, FormControl, InputLabel } from '@mui/material';

const ProjectDetail = () => {
  const { id } = useParams();
  const [project, setProject] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [open, setOpen] = useState(false);
  const [formData, setFormData] = useState({ title: '', description: '', priority: 'medium' });

  useEffect(() => {
    const fetchProject = async () => {
      const res = await axios.get(`http://localhost:5002/api/projects/${id}`, {
        headers: { 'x-auth-token': localStorage.getItem('token') }
      });
      setProject(res.data);
    };
    const fetchTasks = async () => {
      const res = await axios.get(`http://localhost:5002/api/tasks/${id}`, {
        headers: { 'x-auth-token': localStorage.getItem('token') }
      });
      setTasks(res.data);
    };
    fetchProject();
    fetchTasks();
  }, [id]);

  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  const onChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async e => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:5002/api/tasks', { ...formData, project: id }, {
        headers: { 'x-auth-token': localStorage.getItem('token') }
      });
      setTasks([...tasks, res.data]);
      setFormData({ title: '', description: '', priority: 'medium' });
      handleClose();
    } catch (err) {
      console.error(err);
    }
  };

  if (!project) return <Typography>Loading...</Typography>;

  return (
    <div>
      <Typography variant="h4" component="h1" gutterBottom>
        {project.name}
      </Typography>
      <Typography variant="body1" gutterBottom>
        {project.description}
      </Typography>
      <Button variant="contained" color="primary" onClick={handleOpen} sx={{ mb: 2 }}>
        Add Task
      </Button>
      <Typography variant="h5" component="h2" gutterBottom>
        Tasks
      </Typography>
      <List>
        {tasks.map(task => (
          <ListItem key={task._id} divider>
            <ListItemText
              primary={task.title}
              secondary={`Status: ${task.status} | Priority: ${task.priority}`}
            />
          </ListItem>
        ))}
      </List>

      <Dialog open={open} onClose={handleClose}>
        <DialogTitle>Add New Task</DialogTitle>
        <DialogContent>
          <TextField
            autoFocus
            margin="dense"
            label="Task Title"
            type="text"
            fullWidth
            name="title"
            value={formData.title}
            onChange={onChange}
            required
          />
          <TextField
            margin="dense"
            label="Description"
            type="text"
            fullWidth
            multiline
            rows={4}
            name="description"
            value={formData.description}
            onChange={onChange}
          />
          <FormControl fullWidth margin="dense">
            <InputLabel>Priority</InputLabel>
            <Select
              name="priority"
              value={formData.priority}
              onChange={onChange}
            >
              <MenuItem value="low">Low</MenuItem>
              <MenuItem value="medium">Medium</MenuItem>
              <MenuItem value="high">High</MenuItem>
            </Select>
          </FormControl>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose}>Cancel</Button>
          <Button onClick={onSubmit}>Add Task</Button>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default ProjectDetail;