import { Routes, Route } from 'react-router-dom';
import Auth from './auth/Auth.jsx';
import Home from './home/Home.jsx'; // Vamos criar este a seguir

function App() {
  return (
    <Routes>
      {/* Rota inicial: Mostra o Login/Cadastro */}
      <Route path="/" element={<Auth />} />
      
      {/* Rota do Painel: Para onde vamos depois de logar */}
      <Route path="/home" element={<Home />} />
    </Routes>
  );
}

export default App;