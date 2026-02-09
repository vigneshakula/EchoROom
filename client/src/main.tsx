
import { createRoot } from 'react-dom/client'
import {BrowserRouter} from "react-router-dom";
import './index.css'
import { Provider } from "react-redux";
import { store } from "./state/store";
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
    
  <BrowserRouter>
      <Provider store={store}>
        <App />
      </Provider>
  </BrowserRouter>
  ,
)
