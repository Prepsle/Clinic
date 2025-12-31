import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter as Router} from "react-router-dom";
import Index from '../Router/Index';
import './printf/print.css';
import 'antd/dist/reset.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Router>
      <Index />
    </Router>
  </StrictMode>,
)
