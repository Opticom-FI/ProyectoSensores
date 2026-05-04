import Image from 'next/image';
import {
    Box, Divider, Grid, Typography, List, ListItem, ListItemText, ListItemAvatar, Avatar,
    Accordion, AccordionSummary, AccordionDetails
} from '@mui/material';
import React from "react";
import Tarjeta from './Tarjeta';
import Estudiantes from './Estudiantes';

const Participantes = () => {
    // 1. LÍDERES
    const lider = [
        {name:'M.I. Christian Hernández Santiago', degree:'Ingeniería en Telecomunicaciones', image:'/CHR.jpeg'},
        {name:'M.I. Cristian Emmanuel González Reyes', degree:'Ingeniería Civil', image:'/CRI.jpeg'},
        {name:'M.I. Christian Hernández Santiago A.', degree:'Ingeniería en Telecomunicaciones', image:'/Sonrriente.jpg'}
    ];
    // 2. ESTUDIANTES DESTACADOS
    const students = [
        {name:'Carlos Lazcano', career:'Ingeniería en Telecomunicaciones', image: ''},
        {name:'Diego Pedraza', career:'Ingeniería en Telecomunicaciones', image: ''},
        {name:'Iván Arturo Olvera Martínez', career:'Ingeniería Eléctrica Electrónica', image: ''},
        {name:'Manuel Samir', career:'Ingeniería Eléctrica Electrónica', image: ''},
        {name:'David Torres', career:'Ingeniería Eléctrica Electrónica', image: ''},
        {name:'Cristopher Alonso', career:'Ingeniería Aeroespacial', image: ''}
    ];
    // 3. ESTUDIANTES ACTIVOS
    const estudiantesActivos = [
        { name: "Astrid Sandoval", image: "" },
        { name: "Natalia Cervantes", image: "" },
        { name: "Liliana", image: "" },
        { name: "Emir", image: "" },
        { name: "Gael Garcia", image: "" },
        { name: "Antonio Falcon", image: "" },
        { name: "Benjamin Fuentes", image: "" },
        { name: "Johan Cerón", image: "" },
        { name: "Raul", image: "" }
    ];
    // 4. HISTÓRICO
    const historico = [
        { name: "Ileana Angélica Cordero Martínez", image: "" },
        { name: "Angel Uriel Pineda Migranas", image: "" },
        { name: "André Carreño Limones", image: "" },
        { name: "Guillermo Cruz", image: "" },
        { name: "Ana Cristina Ramírez Monzón", image: "" },
        { name: "Gabriela", image: "" },
        { name: "Oscar Santander", image: "" },
        { name: "Benjamin", image: "" },
        { name: "Pineda", image: "" }
    ];
    // La función para las imágenes
    const renderAvatarList = (list: any[]) => (
        <List dense sx={{ width: '100%', maxWidth: 500, margin: 'auto' }}>
            {list.map((persona, index) => (
                <React.Fragment key={index}>
                    <ListItem sx={{ textAlign: 'left', py: 2 }}>
                        <ListItemAvatar sx={{ minWidth: 110 }}>
                            <Avatar
                                alt={persona.name}
                                src={persona.image}
                                sx={{ width: 85, height: 85, bgcolor: '#1565c0', fontSize: '35px' }}
                            >
                                {persona.name.charAt(0)}
                            </Avatar>
                        </ListItemAvatar>
                       
                        {/* el tamaño de 15 px*/}
                        <ListItemText
                            primary={
                                <Typography sx={{ fontSize: '15px', fontWeight: 'bold', color: '#000000' }}>
                                    {persona.name}
                                </Typography>
                            }
                        />
                    </ListItem>
                    {index < list.length - 1 && <Divider variant="inset" component="li" />}
                </React.Fragment>
            ))}
        </List>
    );
    return(
        <>
        {/*  Para los líderes */}
        <Box sx={{ display: 'flex', flexDirection: 'column' }}>
            <Typography sx={{ textAlign: 'center', fontWeight: 'bold', color: 'black', fontSize: '40px' }}>
                Líderes
            </Typography>
            <Grid container sx={{ width: '100%', height: '100%' }}>
                {lider.map((participante)=>(
                    <Grid size={4} sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', gap: '15px', padding: '10px' }} key={participante.name}>
                        <Tarjeta name={participante.name} degree={participante.degree} image={participante.image} />
                    </Grid>
                ))}

            </Grid>
        </Box>
        {/* para los estudiantes destacados */}
        <Box sx={{ display: 'flex', flexDirection: 'column' }}>
            <Typography sx={{ textAlign: 'center', fontWeight: 'bold', color: 'black', fontSize: '40px', marginTop: '30px', marginBottom: '20px' }}>
                Estudiantes
            </Typography>
            <Grid container sx={{ width: '100%', height: '100%' }}>
                {students.map((student)=>(
                    <Grid size={4}
                        sx={{
                            border:'1px solid black',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center',
                            alignItems: 'center',
                            gap: '8px',
                            padding: '15px'
                        }}
                        key={student.name}
                    >
                        <Avatar
                            alt={student.name}
                            src={student.image}
                            sx={{ width: 90, height: 90, bgcolor: '#2e7d32', fontSize: '35px' }}
                        >
                            {student.name.charAt(0)}
                        </Avatar>
                        <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', mt: 1 }}>
                            <Typography sx={{ fontSize: '16px', fontWeight: 'bold', color: '#000', textAlign: 'center' }}>
                                {student.name}
                            </Typography>
                            <Typography sx={{ fontSize: '14px', color: '#555', textAlign: 'center' }}>
                                {student.career}
                            </Typography>
                        </Box>
                    </Grid>
                ))}

            </Grid>    

        </Box>
        {/* para el histórico y los estudiantes activos */}
        <Grid container sx={{ width: '100%', marginTop: '50px', marginBottom: '80px', px: 2 }} spacing={4}>
           
            {/* columna de la izquierda, estudiantes activos */}
            <Grid size={6}>
                <Accordion sx={{ boxShadow: 'none', border: '1px solid #ddd', borderRadius: '8px', '&:before': { display: 'none' } }}>
                    <AccordionSummary expandIcon={<Typography sx={{ fontSize: '20px', color: '#555' }}>▼</Typography>}>
                        <Typography sx={{ width: '100%', textAlign: 'center', fontWeight: 'bold', color: '#222', fontSize: '24px' }}>
                            Estudiantes Activos
                        </Typography>
                    </AccordionSummary>
                   
                    <AccordionDetails sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        {renderAvatarList(estudiantesActivos)}
                    </AccordionDetails>
                </Accordion>
            </Grid>
            {/* columna derecha, históricos */}
            <Grid size={6}>
                <Accordion sx={{ boxShadow: 'none', border: '1px solid #ddd', borderRadius: '8px', '&:before': { display: 'none' } }}>
                    <AccordionSummary expandIcon={<Typography sx={{ fontSize: '20px', color: '#555' }}>▼</Typography>}>
                        <Typography sx={{ width: '100%', textAlign: 'center', fontWeight: 'bold', color: '#555', fontSize: '24px' }}>
                            Histórico de Estudiantes
                        </Typography>
                    </AccordionSummary>
                   
                    <AccordionDetails sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                        {renderAvatarList(historico)}
                    </AccordionDetails>
                </Accordion>
            </Grid>
        </Grid>
        </>
    )
}
export default Participantes;