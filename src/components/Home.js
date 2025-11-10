import React from 'react';
import { Typography, Container,Button } from '@mui/material';
import { Link } from 'react-router-dom';
import {createTheme,ThemeProvider } from '@mui/material/styles'
import { orange } from '@mui/material/colors';
import logo from '../logo.jpg'
import Help from './Help';

const theme = createTheme({
  // palette:{
  //   primary:orange
  // },
   palette: {
          primary: {
            main: '#ff7b56',
            second: '#fff'
            
          },
        },
  shape:{
    borderRadius:15
  }
})

const Home = () => {
  return(
    <>
    

    <ThemeProvider theme={theme}>
      <Container sx={{ mt: 4 , display: 'flex', flexDirection: 'row'}}>
        <img src={logo} width={250} height={250} alt='therapist-logo'></img>
        <Container sx={{ ml:10, mt: 4 , display: 'flex', flexDirection: 'column'}}>
            <h1 style={{fontWeight:'700',  color:'#5c3c82', fontSize:'42px', lineHeight:'45px'}}>Find a South Asian <br></br>Therapist Near You </h1>
            <Button 
            variant='contained'
            bgcolor='primary.main'
            component={Link} 
            to='/find-a-therapist'

            sx={{
              width:200,
              height:50,
              font:'sweet sans pro',
              color:'primary.second',
              textTransform:'none',
              fontWeight: 'bold'
            }}
            
            >
              Search the directory
            </Button>
        </Container>
      </Container>
    </ThemeProvider>
     
      <Container sx={{ mt: 4 }}>
        <Help></Help>
      </Container>
    
      
    </>
  )
}





export default Home;


