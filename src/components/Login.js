import { useState } from "react";
import { Container, TextField, Button, Typography,Box} from '@mui/material'

const Login = () => {
    const [username,setUsername] = useState('')
    const [password,setPassword] = useState('')

    const handleLogin = (event) => {
        alert(`Logged in as: ${username}`);
    }

    return(
        <Container sx={{ mt: 6, width: '400px' }}>
            <Typography variant="h4" gutterBottom>
                Log In
            </Typography>
            <Box component="form" onSubmit={handleLogin}>
                <TextField
                 fullWidth
                 label="Username"
                 variant="outlined"
                 value={username}
                 onChange={(event) => setUsername(event.target.value)}
                 />
                 <TextField
                 fullWidth
                 type="password"
                 label="Password"
                 variant="outlined"
                 value={password}
                 onChange={(event) => setPassword(event.target.value)}
                 />
                 <Button type="submit" variant="contained" color="primary" fullWidth sx={{ mt: 2 }}>
                    Log In
                </Button>

            </Box>

        </Container>
    )

}

export default Login