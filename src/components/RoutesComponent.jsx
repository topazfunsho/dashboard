import { Routes, Route } from "react-router-dom";
import Dashboardd from "../pages/Dashboardd"
import Project from "../pages/Project";
import Login from "./Login";
// import Project from "../pages"

function RoutesComponent() {
  return (
    <Routes>
      <Route path="/" element={<Dashboardd />} />
      <Route path="/project" element={<Project />} />
      <Route path="/login" element={<Login />} />
    </Routes>
  );
}

export default RoutesComponent;