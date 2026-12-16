import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./page/Home";
import Register from "./page/Register";
import Login from "./page/Login";
import ForgotPassword from "./page/ForgotPasswordd";
import ChangePassword from "./page/ChangePassword";
import Term from "./page/Term";
import Dash from "./page/Dashboard";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/casino" element={<Home />} />

        <Route path="/casino/register" element={<Register />} />
        <Route path="/casino/login" element={<Login />} />
        <Route path="/casino/forgot-password" element={<ForgotPassword />} />
        <Route path="/casino/change-password" element={<ChangePassword />} />
        <Route path="/term" element={<Term />} />
        <Route path="/dash" element={<Dash/>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;