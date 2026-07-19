import { Routes, Route } from "react-router-dom";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Projects from "./pages/Projects";
import Tasks from "./pages/Tasks";
import Profile from "./pages/Profile";

function App() {

return (

<Routes>

<Route path="/" element={<Login />} />

<Route path="/register" element={<Register />} />

<Route path="/dashboard" element={<Dashboard />} />

<Route path="/projects" element={<Projects />} />

<Route path="/tasks" element={<Tasks />} />

<Route path="/profile" element={<Profile />} />

</Routes>

);

}

export default App;