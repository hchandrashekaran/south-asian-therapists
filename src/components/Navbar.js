import React from 'react'
import { AppBar,Toolbar,Typography,Button,Box } from '@mui/material'
import { Link } from 'react-router-dom'

const Navbar = () => {
    return(
        <AppBar position='static' color='primary' sx={{backgroundColor:'#eef1f4ff'}} >
            <Toolbar>
                <Typography 
                  variant='h6'
                  component={Link}
                  to="/"
                  sx={{
                        flexGrow: 1,
                        textDecoration: 'none',
                        color: '#ff8000ff',
                        fontWeight: 'bold',
                     }}
                >
                 SOUTH ASIAN Therapists.org
                </Typography>
                <Box>
                    <Button component={Link} to='/find-a-therapist' sx={{color:'#ff8000ff', textTransform:'none', fontWeight: 'bold', font:'sweet sans'}}>
                        Find a therapist
                    </Button>
                    <Button component={Link} to='/join-as-therapist' sx={{color:'#ff8000ff',textTransform:'none', fontWeight: 'bold'}}>
                    Join as a Therapist
                    </Button>
                    <Button component={Link} to='/login' sx={{color:'#ff8000ff',textTransform:'none', fontWeight: 'bold'}}>
                    Log In
                    </Button>
                </Box>

            </Toolbar>

        </AppBar>
    )
}

export default Navbar;