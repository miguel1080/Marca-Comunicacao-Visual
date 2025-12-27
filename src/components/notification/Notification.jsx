// src/components/notification/Notification.jsx
import { useEffect } from 'react';
import './Notification.css';

// Recebe o texto e uma função para limpar esse texto
export default function Notification({ texto, aoFechar }) {

  useEffect(() => {
    // Se tiver texto, inicia um cronômetro de 3 segundos
    if (texto) {
      const timer = setTimeout(() => {
        aoFechar(); // Chama a função do pai para limpar o texto
      }, 4000);

      return () => clearTimeout(timer); // Limpa o timer se sair da tela
    }
  }, [texto, aoFechar]);

  // Se não tiver texto, não mostra nada (retorna null)
  if (!texto) return null;

  return (
    <div className="notificacao-box">
      {texto}
    </div>
  );
}