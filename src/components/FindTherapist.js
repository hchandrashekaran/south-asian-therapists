import { Typography,Container } from "@mui/material";

const FindTherapist = () => {
    return(
        <Container sx={{mt:4}}>
            <Typography variant="h4" gutterBottom sx={{color:'#ff8000ff', fontWeight: 'bold'}}>
                 Find a Therapist near you
            </Typography>
            <Typography sx={{color:'#ff8000ff', fontWeight: 'bold'}}>
                Browse our directory of high-quality, culturally sensitive South Asian Therapists near you.
            </Typography>

        </Container>
    )
}

export default FindTherapist