import { LeafProvider } from "./components/LeafProvider";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App.jsx";
import { I18nProvider } from "./i18n";
import "./index.css";
import "./editorial.css";
import "./motion.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <I18nProvider>
      <LeafProvider>
        <App />
      </LeafProvider>
    </I18nProvider>
  </StrictMode>
);
