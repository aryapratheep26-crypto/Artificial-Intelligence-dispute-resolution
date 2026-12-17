import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import SubmitDispute from "./pages/SubmitDispute";
import DisputeAnalysis from "./pages/DisputeAnalysis";
import MediationRoom from "./pages/MediationRoom";
import Agreement from "./pages/Agreement";
import AIAnalysis from "./pages/AIAnalysis";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/submit-dispute" element={<SubmitDispute />} />
        <Route path="/analysis" element={<DisputeAnalysis />} />
        <Route path="/mediation" element={<MediationRoom />} />
        <Route path="/agreement" element={<Agreement />} />
        <Route path="/ai-analysis" element={<AIAnalysis />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;