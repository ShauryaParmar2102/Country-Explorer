import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import CountryDetails from "./pages/CountryDetails";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";

function App() {
  return (
    <Router>
      <Navbar /> 
      <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/country/:name" element={<CountryDetails />} />
          </Routes>
          </Router>
  );
}

export default App;