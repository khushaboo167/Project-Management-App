import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import AuthContext from '../../context/AuthContext';
import { Typography, Grid, Card, CardContent, CardActions, Button } from '@mui/material';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const [projects, setProjects] = useState([]);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchProjects = async () => {
      const res = await axios.get('http://localhost:5002/api/projects', {
        headers: { 'x-auth-token': localStorage.getItem('token') }
      });
      setProjects(res.data);
    };
    fetchProjects();
  }, []);

  return (
    <div>
      <Typography variant="h4" component="h1" gutterBottom>
        Welcome {user ? user.name : ''}
      </Typography>
      <Typography variant="h5" component="h2" gutterBottom>
        Your Projects
      </Typography>
      <Grid container spacing={3}>
        {projects.map(project => (
          <Grid item xs={12} sm={6} md={4} key={project._id}>
            <Card>
              <CardContent>
                <Typography variant="h6">{project.name}</Typography>
                <Typography variant="body2" color="text.secondary">
                  {project.description}
                </Typography>
              </CardContent>
              <CardActions>
                <Button size="small" component={Link} to={`/projects/${project._id}`}>
                  View Details
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </div>
  );
};

export default Dashboard;