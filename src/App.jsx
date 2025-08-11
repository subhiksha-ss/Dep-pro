import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./component/Login";
import ForgotPassword from "./component/ForgotPassword";
import Dashboard from "./component/Dashboard";
import Signup from "./component/Signup";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/ForgotPassword" element={<ForgotPassword />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
  );
}

export default App;
