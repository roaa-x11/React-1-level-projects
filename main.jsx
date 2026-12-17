import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
//import './styleFirstTask.css'
//import AppFirstTask from './AppFirstTask.jsx' 
//import App from './App.jsx'
//import './index.css'
//import AppTask20 from './AppTask20.jsx'
import AppTask30 from './Task 30/AppTask30.jsx';
import "../src/Task 30/styleTask30.css";
import App from './App.jsx';
import './index.css';
//import "./styleTask20.css";
//  <AppFirstTask /> task 10 çalışsın diye 

//<AppTask20/>
createRoot(document.getElementById('root')).render(
  <StrictMode>
{/** <AppTask30/>*/}

<App/>
  </StrictMode>,
)
