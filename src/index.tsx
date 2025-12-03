import ReactDOM from "react-dom/client";
import App from './App';
import "./main.css";
import './i18n';

const rootElement = document.getElementById("root")!;
const root = ReactDOM.createRoot(rootElement)
root.render(<App />)