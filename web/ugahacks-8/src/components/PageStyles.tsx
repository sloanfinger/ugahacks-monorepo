import { useState, type ReactNode } from "react";
import { StylesProvider, createGenerateClassName } from "@material-ui/core/styles";

// The build renders every page in one process, so Material UI's class name
// counter and style cache would carry over between pages. Next rendered each
// page on its own. Start each page with a fresh counter and cache so the
// prerendered class names match the ones the browser generates.
export default function PageStyles({ children }: { children: ReactNode }) {
  const [generateClassName] = useState(() => createGenerateClassName());
  const [sheetsManager] = useState(() => new Map());
  return (
    <StylesProvider generateClassName={generateClassName} sheetsManager={sheetsManager}>
      {children}
    </StylesProvider>
  );
}
