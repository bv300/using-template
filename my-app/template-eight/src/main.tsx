import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import TemplateEight from "../../components/tem-eight/TemplateEight";
import "../../components/tem-eight/template-eight.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <TemplateEight />
  </StrictMode>,
);
