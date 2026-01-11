import { useEffect } from "react";
import "./Notification.css";

export default function Notification({ texto, aoFechar }) {
  useEffect(() => {
    if (texto) {
      const timer = setTimeout(() => {
        aoFechar();
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [texto, aoFechar]);

  if (!texto) return null;

  return <div className="notificacao-box">{texto}</div>;
}
