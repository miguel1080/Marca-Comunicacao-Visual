import "./ToggleSwitch.css";

export default function ToggleSwitch({
  labelLeft,
  labelRight,
  state,
  setState,
}) {
  const toggle = () => {
    setState(!state);
  };

  return (
    <div className="toggle-container" onClick={toggle}>
      <div
        className={`toggle-slider ${state ? "slide-left" : "slide-right"}`}
      ></div>
  
      <div
        className={`toggle-label ${state ? "active-text" : "inactive-text"}`}
      >
        {labelLeft}
      </div>

      <div
        className={`toggle-label ${!state ? "active-text" : "inactive-text"}`}
      >
        {labelRight}
      </div>
    </div>
  );
}
