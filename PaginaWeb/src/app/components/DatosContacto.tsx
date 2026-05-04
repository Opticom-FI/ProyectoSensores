import Image from 'next/image';
import {
    Box, Divider, Grid, Typography, List, ListItem, ListItemText, ListItemAvatar, Avatar,
    Accordion, AccordionSummary, AccordionDetails
} from '@mui/material';
import React from "react";
import TarjetaContacto from './TarjetaContacto';
import { workAsyncStorage } from 'next/dist/server/app-render/entry-base';

const DatosContacto = () => {
    // 1. LÍDERES
    const Dependencias = [
        {name:'OPTICOM', rol:'Departamento de Servicio Social', email:'opticom@ingenieria.unam.edu', image:'/LogoOpticom.png', workprofile: 'https://www.linkedin.com/company/opticom-fi-unam/'},
    ];
    return (
    <Box sx={{ padding: '20px' }}>
        <Grid container spacing={2}>
            {Dependencias.map((dep, index) => (
                <Grid size={{ xs: 12, sm: 6, md: 6 }} key={index}>
                    <TarjetaContacto
                        name={dep.name}
                        rol={dep.rol}
                        email={dep.email}
                        image={dep.image}
                        workprofile={dep.workprofile}
                    />
                </Grid>
            ))}
        </Grid>
    </Box>
    );
}
export default DatosContacto;