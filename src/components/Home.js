import React from 'react';
import { Typography, Container } from '@mui/material';

const Home = () => (
  <Container sx={{ mt: 4 }}>
    <Typography variant="h4" gutterBottom sx={{color:'#ff8000ff', fontWeight: 'bold'}}>
      Welcome to SOUTH ASIAN Therapists.org
    </Typography>
    <Typography variant="body1" sx={{color:'#ff8000ff', fontWeight: 'bold'}}>
      Find a South Asian Therapist Near You
    </Typography>
  </Container>
);

export default Home;
