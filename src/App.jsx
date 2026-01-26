// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'
import { BrowserRouter } from "react-router-dom";
import Dashboardd from "./pages/Dashboardd"
import RoutesComponent from "./components/RoutesComponent";
function App() {
  return (
    <div>
      <BrowserRouter>
        <RoutesComponent />
      </BrowserRouter>
    </div>
  )
}

export default App