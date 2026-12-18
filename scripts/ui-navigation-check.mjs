import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const layout = await readFile(new URL("../app/layout.tsx", import.meta.url), "utf8");
const styles = await readFile(new URL("../app/globals.css", import.meta.url), "utf8");
const navbar = await readFile(new URL("../app/components/Navbar/NavBarMobile.tsx", import.meta.url), "utf8");
const desktopNavbar = await readFile(new URL("../app/components/Navbar/NavBarPc.tsx", import.meta.url), "utf8");
const app = await readFile(new URL("../app/App.tsx", import.meta.url), "utf8");

assert.match(layout, /<html lang="ru"/, "AniX document language must match its Russian interface");
assert.match(layout, /https:\/\/anix-preview\.igorzstalker\.workers\.dev/, "Open Graph metadata must not use the example.com placeholder");
assert.match(app, /Inter\(\{ subsets: \["latin", "cyrillic"\] \}\)/, "Russian UI must load the Cyrillic font subset");
assert.match(styles, /env\(safe-area-inset-bottom\)/, "Mobile navigation must respect the iOS home indicator");
assert.match(styles, /:focus-visible/, "Keyboard focus styles must remain available");
assert.match(navbar, /aria-current=\{isActive\(item\.href\) \? "page" : undefined\}/, "Mobile navigation must expose the current page");
assert.match(styles, /footer\.fixed a\[aria-current="page"\]/, "Active mobile navigation needs a visible state");
assert.match(desktopNavbar, /aria-current=\{isActive\(item\.href\) \? "page" : undefined\}/, "Desktop navigation must expose the current page");
assert.match(styles, /header\.sticky a\[aria-current="page"\]/, "Active desktop navigation needs a visible state");

assert.match(styles, /min-width: 48px/, "Navigation controls must remain touch accessible");
assert.match(styles, /footer\\.fixed a:active/, "Mobile navigation needs tactile feedback");
assert.match(styles, /prefers-reduced-motion:\\s*reduce/, "Navigation motion must respect reduced-motion preferences");
console.log("AniX navigation and metadata checks passed.");
