import "./LogoFloat.css";
import Logo from "../../assets/LogoMarca2.svg";

export default function LogoFloat() {
  return (
    <div className="logo-float-container">
      <img src={Logo} alt="Logo Marca Comunicação Visual" />
    </div>
  );
}
