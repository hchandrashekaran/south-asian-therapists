import React from 'react'
import Box from '@mui/material/Box';

import { createTheme, ThemeProvider } from '@mui/material/styles';
import { Link } from 'react-router-dom';
import { Container, Button } from '@mui/material';
import books from '../books.jpg'

const theme = createTheme({
    palette:{
          primary: {
            main: '#ffe2d4',
            second: '#ff7b56',
            third: '#dad1ff',
            fourth: '#eef1f4ff'        
          },
          btn:{
            main:'#fff',
            dark:'#89143f'
          }
    },
    shape:{
         borderBottomLeftRadius:30,
         borderBottomRightRadius:30,
    }
})



function Help() {
  return (
    <>
    <h1 style={{fontWeight:'500',  color:'#ff7b56', fontSize:'32px', lineHeight:'45px', marginLeft:400 , fontWeight: 'bold'}}>How can we help you ?</h1>
    <ThemeProvider
      theme={theme}
    >
    <Container  sx={{ mt: 4 , display: 'flex', flexDirection: 'row'}}
    >
        <Box
        sx={{
          width: 300,
          height: 300,          
          borderBottomLeftRadius:30,
          borderBottomRightRadius:30,
          bgcolor: 'primary.main',
          mr:4
          
         
        }}
        display="flex"
        flexDirection="row"
        justifyContent="center"
        alignItems="center"
      >
        <div>
             <h1 style={{fontWeight:'700',  color:'#ff7b56', fontSize:'30px', lineHeight:'31px', marginLeft:50}}>I'm looking for a Therapist ?</h1>            
            <Button variant='contained'  component={Link} to='/find-a-therapist' 
            sx={{
                bgcolor: 'btn.main',
                '&:hover': {
                    bgcolor: 'btn.dark',
                },
                font:'sweet sans',
                color:'primary.second',
                textTransform:'none',
                ml:10,
                mt:2,
                borderRadius:5,
                fontWeight: 'bold'
                }}>Start Your Search</Button>
        </div>      
         
      </Box>

      <Box
        sx={{
          width: 300,
          height: 300,          
          borderBottomLeftRadius:30,
          borderBottomRightRadius:30,
          bgcolor: 'primary.second',
          mr:4
          
         
        }}
        display="flex"
        flexDirection="row"
        justifyContent="center"
        alignItems="center"
      >
        <div>
             <h1 style={{fontWeight:'700',  color:'#d6cccaff', fontSize:'30px', lineHeight:'31px', marginLeft:50}}>I am a South Asian Therapist</h1>            
            <Button variant='contained'  component={Link} to='/join-as-therapist' 
            sx={{
                bgcolor: 'btn.main',
                '&:hover': {
                    bgcolor: 'btn.dark',
                },
                font:'sweet sans pro',
                color:'primary.second',
                textTransform:'none',
                ml:10,
                mt:2,
                borderRadius:5,
                fontWeight: 'bold'
                }}>Join Our Directory</Button>
        </div>      
         
      </Box>


      <Box
        sx={{
          width: 300,
          height: 300,          
          borderBottomLeftRadius:30,
          borderBottomRightRadius:30,
          bgcolor: 'primary.third',
          
         
        }}
        display="flex"
        flexDirection="row"
        justifyContent="center"
        alignItems="center"
      >
        <div>
             <h1 style={{fontWeight:'700',  color:'#ff7b56', fontSize:'30px', lineHeight:'31px', marginLeft:50}}>I want to learn more about Therapy</h1>            
            <Button variant='contained'  component={Link} to='/faq' 
            sx={{
                bgcolor: 'btn.main',
                '&:hover': {
                    bgcolor: 'btn.dark',
                },
                font:'sweet sans',
                color:'primary.second',
                textTransform:'none',
                ml:10,
                mt:2,
                borderRadius:5,
                fontWeight: 'bold'
                }}>Find out more</Button>
        </div>      
         
      </Box>
    </Container>

    <Container sx={{ mt: 20 , display: 'flex', flexDirection: 'row'}}>

        <Box
        sx={{
          width: 900,
          height: 300,          
          borderBottomLeftRadius:30,
          borderBottomRightRadius:30,
          bgcolor: 'primary.fourth',
          
         
        }}
        display="flex"
        flexDirection="row"
        // justifyContent="center"
        alignItems="center"
      >
        <img src={books} width={250} height={250}  alt='workbooks-logo'></img>
        <Container sx={{ ml:10, mt: 2 , display: 'flex', flexDirection: 'column'}}>
            <h3 style={{fontWeight:'bold',  color:'#ff7b56', fontSize:'28px', lineHeight:'30px', fontFamily:'sweet-sans'}}>Check out our Mental Health Therapy Workbooks</h3>
            <p>
                *Over 10,000 copies sold!* Our best-selling workbooks
                 are designed to help you take control of your mental 
                 health by providing a structured framework for learning
                 about mental health therapy topics and addressing
                  mental health concerns.
            </p>
            <Button 
                        variant='contained'
                        bgcolor='primary.second'
                        component={Link} 
                        to='/workbooks'
            
                        sx={{
                          width:200,
                          height:50,
                          font:'sweet sans pro',
                          color:'btn.dark',
                          textTransform:'none',
                          fontWeight: 'bold',
                          borderRadius:4,
                          ml:10
                        }}
                        
                        >
                          Explore our workbooks
                        </Button>
           
        </Container>
      </Box>


    </Container >
      
    </ThemeProvider>

    
    </>

   
  )
}

export default Help
