import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { AuthProvider } from "./auth/AuthContext";
import "./index.css";
import "./home.css";
import "./member.css";
import "./shop.css";
import "./bag.css";
import "./locker.css";
import "./story.css";
import { BagProvider } from "./bag/BagContext";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <BagProvider>
          <App />
        </BagProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);
