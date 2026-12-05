"use client";

import { useEffect, useState } from "react";
import { BrowserRouter } from "react-router-dom";
import App from "./src/App.jsx";

export default function TemplateNine() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <div id="tem-nine-app" aria-busy={!isMounted}>
      {isMounted ? (
        <BrowserRouter basename="/tem-nine">
          <App enableSmoothScroll={false} />
        </BrowserRouter>
      ) : (
        <div className="template-nine-loading" role="status">
          Open Atlas Journeys
        </div>
      )}
    </div>
  );
}
