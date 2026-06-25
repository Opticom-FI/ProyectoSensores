'use client';

import { useSession, signIn, signOut } from 'next-auth/react';

export default function AuthStatus() {
  const { data: session, status } = useSession();

  const textStyle = {
    backgroundColor: '#C01A1A',
    color: 'white',
    padding: '8px',
    display: 'inline-block',
    borderRadius: '5px',
  };

  const buttonStyle = {
    padding: '10px',
    backgroundColor: '#153E75',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
  };

  if (status === "loading") {
    return (
      <div style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        gap: '10px',
        width: 'fit-content',
        marginLeft: '20px'
      }}>
        <p style={textStyle}>Cargando Sesión...</p>
      </div>
    );
  }

  if (session) {
    return (
      <div style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        gap: '10px',
        width: 'fit-content',
        marginLeft: '20px'
      }}>
        <p style={textStyle}>Bienvenido, {session.user?.name}</p>

        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <button style={buttonStyle} onClick={() => signOut()}>
            Cerrar Sesión
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      gap: '10px',
      width: 'fit-content',
      marginLeft: '20px'
    }}>
      <p style={textStyle}>No has iniciado sesión.</p>

      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <button style={buttonStyle} onClick={() => signIn("Credentials")}>
          Iniciar Sesión
        </button>
      </div>
    </div>
  );
}