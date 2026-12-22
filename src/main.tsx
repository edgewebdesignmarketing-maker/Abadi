import { createRoot, hydrateRoot } from "react-dom/client";
import App from "./App";
import "@fontsource-variable/plus-jakarta-sans/wght.css";
import "@fontsource/atkinson-hyperlegible/400.css";
import "@fontsource/atkinson-hyperlegible/700.css";
import "./styles.css";

const root = document.getElementById("root")!;
const app = <App path={location.pathname.replace(/(\.html|\/)$/, "") || "/"} />;
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
