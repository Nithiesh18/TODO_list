// import { StrictMode } from 'react'
// import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.jsx'
// import "./App.css";

// createRoot(document.getElementById('root')).render(
//   <StrictMode>
//     <App />
//   </StrictMode>,
// )
import { createRoot } from "react-dom/client";

function TestApp() {
  return <h1>TODO LIST REACT IS WORKING!</h1>;
}

createRoot(document.getElementById("root")).render(<TestApp />);