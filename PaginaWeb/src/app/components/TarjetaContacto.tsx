import Image from 'next/image';
import { Box, Link, Typography } from '@mui/material';
import React from "react";

const TarjetaContacto = ({name, rol, email, image, workprofile,}) => {
    return (
        <Box
            sx={{
                display: 'flex',
                alignItems: 'center',
                gap: '20px',
                padding: '15px',
            }}
            >
            {/* Imagen */}
            <Image 
                src={image} 
                width={300} 
                height={300} 
                alt="Contacto"
                style={{
                objectFit: 'contain',
                }}
            />

            {/* Información */}
            <Box>
                <Typography fontWeight="bold">
                {name}
                </Typography>

                <Typography fontStyle="normal">
                {rol}
                </Typography>

                <Typography fontStyle="normal">
                {email}
                </Typography>

                <Link href={workprofile} target="_blank" rel="noopener noreferrer" underline='none' color='inherit'>
                LinkedIn
                </Link>
            </Box>
        </Box>
    );
}

export default TarjetaContacto;