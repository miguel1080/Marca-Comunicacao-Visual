import "./ButtonMain.css";

export default function ButtonMain({ children, type = "button", onClick }) {
  return (
    <div className="button-main-container">
      <button className="button-main" type={type} onClick={onClick}>
        {children}
      </button>
    </div>
  );
}
