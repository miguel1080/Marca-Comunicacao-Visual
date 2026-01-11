import { Routes, Route } from "react-router-dom";
import Auth from "./auth/Auth.jsx";
import Home from "./home/Home.jsx";
import Loading from "../components/loading/Loading.jsx";
import Printing from "./printing/Printing.jsx";

function App() {
  return (
    <>
      <Loading />

      <Routes>
        <Route path="/printing" element={<Printing />} />
        <Route path="/" element={<Auth />} />
        <Route path="/home" element={<Home />} />
      </Routes>
    </>
  );
}

export default App;
