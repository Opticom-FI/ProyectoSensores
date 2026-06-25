import { Box, Typography, Divider } from '@mui/material';
import React from "react";
import DatosContacto from '../components/DatosContacto';

function Page() {
    return (
        <Box
            sx={{
                display: 'flex',
                flexDirection: 'column',
                paddingTop: '20px',
                paddingLeft: {
                    sm: '25px',
                    md: '250px'
                },
                paddingRight: {
                    sm: '25px',
                    md: '250px'
                },
            }}
        >

            {/* Título */}
            <Typography
            sx={{
                textAlign: 'center',
                fontWeight: 'bold',
                color: 'black',
                fontSize: '40px',
            }} 
            >
                Contactanos
            </Typography>

            <Divider sx={{ marginBottom: '20px' }} />

            {/* Aquí llamas a tu componente */}
            <DatosContacto />

        </Box>
    );
}

export default Page;