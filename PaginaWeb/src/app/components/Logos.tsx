import Image from 'next/image';
import { Box, Grid, Link, Typography } from '@mui/material';

const Logos = () => {
	return (
		<Box
			sx={{
				backgroundColor: '#D9D9D9',
				borderBottom: '3px solid #e20e0e',
				py: { xs: 1, sm: 1, md: 1, },
				width: '100%',
			}}
		>
			<Grid
				container
				alignItems="center"
				justifyContent="space-between"
				wrap='nowrap'
				sx={{ px: {xs: 3, md: 25.9}}}
			>

				{/* UNAM + FACULTAD */}
				<Grid
					item
					xs={12}
					md={6}
					sx={{
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
						gap: { xs: 0.5, sm: 0.5, md: 0.5 },
					}}
				>

					<Link href="https://www.unam.mx" target="_blank">
						<Box sx={{ width: { xs: 80, sm: 80, md: 85 } }}>
							<Image
								src="/LogoUNAM.png"
								width={85}
								height={95}
								alt="UNAM"
								style={{ width: '100%', height: 'auto' }}
							/>
						</Box>
					</Link>

					<Link href="https://www.ingenieria.unam.mx/" target="_blank">
						<Box sx={{ width: { xs: 80, sm: 80, md: 85 } }}>
							<Image
								src="/LogoFI.png"
								width={85}
								height={95}
								alt="Facultad de Ingeniería"
								style={{ width: '100%', height: 'auto' }}
							/>
						</Box>
					</Link>

					{/* TEXTO FACULTAD (solo en pantallas grandes) */}
					<Box sx={{ display: { xs: 'none', lg: 'block' } }}>
						<Link
							href="https://www.ingenieria.unam.mx/"
							target="_blank"
							underline="none"
							color="inherit"
						>
							<Typography
								sx={{
									fontSize: { md: '20px' },
									lineHeight: 1,
									color: 'primary.main',
								}}
							>
								Facultad de
							</Typography>

							<Typography
								sx={{
									fontWeight: 'bold',
									fontSize: { md: '28px' },
									lineHeight: 1,
									color: 'primary.main',
								}}
							>
								Ingeniería
							</Typography>
						</Link>
					</Box>

				</Grid>

				{/* EMUSHI */}
				<Grid
					item
					xs={12}
					md={6}
					sx={{
						display: 'flex',
						alignItems: 'center',
						justifyContent: 'center',
						gap: 0.1,
					}}
				>

					{/* Gota verde (solo en pantallas grandes) */}
					<Box
						sx={{
							width: { md: 110 },
							display: { xs: 'none', lg: 'block' }
						}}
					>
						<Image
							src="/Logonuevo.png"
							width={110}
							height={100}
							alt="Logo EMUSHI"
							style={{ width: '100%', height: 'auto' }}
						/>
					</Box>

					{/* Letras EMUSHI */}
					<Box
						sx={{
							width: { xs: 240, md: 300 },
						}}
					>
						<Image
							src="/LetrasEMUSHI.png"
							width={300}
							height={50}
							alt="EMUSHI"
							style={{ width: '100%', height: 'auto' }}
						/>
					</Box>

				</Grid>

			</Grid>
		</Box>
	);
};

export default Logos;