import { useNavigate } from "react-router-dom";
import "./Printing.css";
import NavBar from "../../components/navbar/navBar.jsx";

export default function Printing() {
    return (
        <div className="printing-page">
            <NavBar />
        <h1>Página de Impressão</h1> 
        </div>
    );
}
