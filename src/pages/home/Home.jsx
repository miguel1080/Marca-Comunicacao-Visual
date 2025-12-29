import { useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div style={{ 
      height: '100vh', 
      display: 'flex', 
      flexDirection: 'column',
      alignItems: 'center', 
      justifyContent: 'center',
      background: '#f0f2f5'
    }}>
      <h1 style={{ color: '#333' }}>Bem-vindo ao Sistema!</h1>
      <button 
        onClick={() => navigate('/')} 
        style={{ 
          marginTop: '20px', 
          padding: '10px 20px', 
          cursor: 'pointer',
          background: 'rgb(29, 32, 194)',
          color: 'white',
          border: 'none',
          borderRadius: '5px'
        }}
      >
        Sair / Logout
      </button>
    </div>
  )
}