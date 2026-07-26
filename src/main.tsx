import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";

import App from "@/App";
import "@/index.css";

const rootElement = document.getElementById("root");

if (!rootElement) {
    throw new Error("Root element was not found.");
}

createRoot(rootElement).render(
    <StrictMode>
        <BrowserRouter>
            <App />
        </BrowserRouter>
    </StrictMode>,
);

function removeInitialLoader() {
    const loader = document.getElementById("initial-loader");

    if (!loader) {
        return;
    }

    loader.classList.add("is-hidden");

    window.setTimeout(() => {
        loader.remove();
    }, 550);
}

window.requestAnimationFrame(() => {
    window.requestAnimationFrame(removeInitialLoader);
});
