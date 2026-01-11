import { useNavigate } from "react-router-dom";
import NavBar from "../../components/navbar/navBar.jsx";
import "./Home.css";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-page">
      <NavBar />
      <h1>Bem-vindo ao Sistema!</h1>
    </div>
  );
}
