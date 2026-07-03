import * as React from "react"
import { createRoot } from "react-dom/client"

import { DocsApp } from "./docs/app"
import "./styles/globals.css"

createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <DocsApp />
  </React.StrictMode>,
)
