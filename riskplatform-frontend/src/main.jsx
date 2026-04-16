import { createRoot } from "react-dom/client";
import App from "./app/App.jsx";
import "./index.css";   // ✅ THIS LINE IS IMPORTANT

createRoot(document.getElementById("root")).render(
  <App />
);